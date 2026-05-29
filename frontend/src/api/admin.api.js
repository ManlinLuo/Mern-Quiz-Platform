import client from './client.js';

export async function listQuestions(params = {}) {
  const data = await client.get('/admin/questions', { params });
  return data.questions;
}

export async function createQuestion(payload) {
  return client.post('/admin/questions', payload);
}

export async function updateQuestion(id, payload) {
  return client.put(`/admin/questions/${id}`, payload);
}

export async function deleteQuestion(id) {
  return client.delete(`/admin/questions/${id}`);
}

export async function toggleQuestion(id) {
  return client.patch(`/admin/questions/${id}/toggle`);
}

export async function bulkImportQuestions(questions) {
  return client.post('/admin/questions/import', { questions });
}
