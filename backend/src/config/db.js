import mongoose from 'mongoose';
import Question from '../models/Question.js';
import Score from '../models/Score.js';
import User from '../models/User.js';

function createUsernameSeed(user) {
  const emailLocalPart = user.email?.split('@')[0];
  const base = emailLocalPart || user.name || 'player';

  return base
    .trim()
    .replace(/\s+/g, '_')
    .slice(0, 24) || 'player';
}

async function createUniqueUsername(baseUsername, userId) {
  let attempt = 0;

  while (attempt < 100) {
    const suffix = attempt === 0 ? '' : `_${attempt}`;
    const candidate = `${baseUsername}${suffix}`.slice(0, 30);
    const existing = await User.collection.findOne({
      _id: { $ne: userId },
      username: candidate,
    });

    if (!existing) {
      return candidate;
    }

    attempt += 1;
  }

  throw new Error('Failed to generate a unique username for legacy user migration');
}

async function migrateLegacyUsers() {
  const legacyUsers = await User.collection.find({
    $or: [
      { username: { $exists: false } },
      { username: null },
      { username: '' },
    ],
  }).toArray();

  if (legacyUsers.length === 0) {
    return;
  }

  for (const legacyUser of legacyUsers) {
    const baseUsername = createUsernameSeed(legacyUser);
    const username = await createUniqueUsername(baseUsername, legacyUser._id);

    await User.collection.updateOne(
      { _id: legacyUser._id },
      { $set: { username } },
    );
  }

  console.log(`Migrated ${legacyUsers.length} legacy user record(s) to username-based auth.`);
}

export async function connectDB() {
  const uri = process.env.MONGODB_URI;

  if (!uri) {
    throw new Error('MONGODB_URI is not defined in environment variables');
  }

  await mongoose.connect(uri);
  await migrateLegacyUsers();
  await Promise.all([
    User.syncIndexes(),
    Question.syncIndexes(),
    Score.syncIndexes(),
  ]);
  console.log('MongoDB connected');
}

export default connectDB;
