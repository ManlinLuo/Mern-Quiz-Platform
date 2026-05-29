import axios from 'axios';

export const TOKEN_KEY = 'quiz_token';

const client = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

client.interceptors.request.use((config) => {
  const token = localStorage.getItem(TOKEN_KEY);

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

client.interceptors.response.use(
  (response) => {
    const payload = response.data;

    if (payload?.success === false) {
      const error = new Error(payload.error || 'Request failed');
      error.status = response.status;
      return Promise.reject(error);
    }

    if (payload?.success === true) {
      return payload.data;
    }

    return payload;
  },
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem(TOKEN_KEY);
    }

    const message =
      error.response?.data?.error || error.message || 'Request failed';
    const wrappedError = new Error(message);
    wrappedError.status = error.response?.status;
    return Promise.reject(wrappedError);
  },
);

export async function getHealth() {
  return client.get('/health');
}

export default client;
