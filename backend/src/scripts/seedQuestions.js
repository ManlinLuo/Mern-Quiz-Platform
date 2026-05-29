import 'dotenv/config';
import mongoose from 'mongoose';
import connectDB from '../config/db.js';
import Question from '../models/Question.js';
import User from '../models/User.js';
import demoQuestions from '../data/demoQuestions.js';
import { DEMO_ADMIN } from '../data/demoUsers.js';
import { hashPassword } from '../utils/password.js';

function buildCategorySummary(questions) {
  return questions.reduce((summary, question) => {
    summary[question.category] = (summary[question.category] || 0) + 1;
    return summary;
  }, {});
}

async function seedAdminUser() {
  const passwordHash = await hashPassword(DEMO_ADMIN.password);
  const user = await User.findOneAndUpdate(
    { username: DEMO_ADMIN.username },
    {
      username: DEMO_ADMIN.username,
      passwordHash,
      role: DEMO_ADMIN.role,
    },
    { upsert: true, new: true, setDefaultsOnInsert: true },
  );

  console.log(`Seeded demo admin user "${user.username}" (role: ${user.role}).`);
  console.log(`  Username: ${DEMO_ADMIN.username}`);
  console.log(`  Password: ${DEMO_ADMIN.password}`);
}

async function seedQuestions() {
  await connectDB();

  await seedAdminUser();

  const operations = demoQuestions.map((question) => ({
    updateOne: {
      filter: {
        text: question.text,
        category: question.category,
      },
      update: {
        $set: question,
      },
      upsert: true,
    },
  }));

  const result = await Question.bulkWrite(operations);
  const categorySummary = buildCategorySummary(demoQuestions);

  console.log(`Seeded ${demoQuestions.length} demo questions.`);
  console.log(
    `Upserted ${result.upsertedCount}, modified ${result.modifiedCount}, matched ${result.matchedCount}.`,
  );

  Object.entries(categorySummary).forEach(([category, count]) => {
    console.log(`- ${category}: ${count}`);
  });
}

seedQuestions()
  .then(async () => {
    await mongoose.disconnect();
    console.log('Database seed complete.');
  })
  .catch(async (error) => {
    console.error('Failed to seed demo questions:', error.message);
    await mongoose.disconnect();
    process.exit(1);
  });
