import Question from '../models/Question.js';

function toAdminQuestion(question) {
  return {
    id: question._id,
    text: question.text,
    options: question.options,
    correctAnswer: question.correctAnswer,
    category: question.category,
    isActive: question.isActive,
    createdAt: question.createdAt,
    updatedAt: question.updatedAt,
  };
}

function toQuestionDocument(input) {
  return {
    text: input.text,
    options: input.options,
    correctAnswer: input.correctAnswer,
    category: input.category,
    isActive: input.isActive ?? true,
  };
}

async function getQuestionByIdOrThrow(id) {
  const question = await Question.findById(id);

  if (!question) {
    const error = new Error('Question not found');
    error.statusCode = 404;
    throw error;
  }

  return question;
}

export async function listAdminQuestions(filters = {}) {
  const query = {};

  if (filters.category) {
    query.category = filters.category;
  }

  if (typeof filters.isActive === 'boolean') {
    query.isActive = filters.isActive;
  }

  const questions = await Question.find(query).sort({
    category: 1,
    createdAt: -1,
  });

  return {
    questions: questions.map(toAdminQuestion),
  };
}

export async function createAdminQuestion(input) {
  const question = await Question.create(toQuestionDocument(input));

  return toAdminQuestion(question);
}

export async function bulkImportAdminQuestions(inputs) {
  const questions = await Question.insertMany(inputs.map(toQuestionDocument));

  return {
    createdCount: questions.length,
    questions: questions.map(toAdminQuestion),
  };
}

export async function updateAdminQuestion(id, input) {
  const question = await getQuestionByIdOrThrow(id);

  question.text = input.text;
  question.options = input.options;
  question.correctAnswer = input.correctAnswer;
  question.category = input.category;
  question.isActive = input.isActive ?? question.isActive;

  await question.save();

  return toAdminQuestion(question);
}

export async function deleteAdminQuestion(id) {
  const question = await getQuestionByIdOrThrow(id);
  await question.deleteOne();

  return {
    id: question._id,
    deleted: true,
  };
}

export async function toggleAdminQuestion(id) {
  const question = await getQuestionByIdOrThrow(id);
  question.isActive = !question.isActive;

  await question.save();

  return toAdminQuestion(question);
}
