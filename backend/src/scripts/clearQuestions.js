import 'dotenv/config';
import mongoose from 'mongoose';
import connectDB from '../config/db.js';
import Question from '../models/Question.js';

async function clearQuestions() {
  await connectDB();

  const result = await Question.deleteMany({});

  console.log(`Deleted ${result.deletedCount} question(s) from the database.`);
}

clearQuestions()
  .then(async () => {
    await mongoose.disconnect();
    console.log('Done. You can re-import via Admin → Import or `npm run seed`.');
  })
  .catch(async (error) => {
    console.error('Failed to clear questions:', error.message);
    await mongoose.disconnect();
    process.exit(1);
  });
