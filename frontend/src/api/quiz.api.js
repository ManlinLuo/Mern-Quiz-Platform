import client from './client.js';

export async function getCategories() {
  const data = await client.get('/quiz/categories');
  return data.categories;
}

export async function startQuiz(category) {
  return client.post('/quiz/start', { category });
}

export async function submitQuiz(category, answers) {
  return client.post('/quiz/submit', { category, answers });
}
