import { loginUser, registerUser } from '../services/auth.service.js';

export async function register(req, res, next) {
  try {
    const { username, password } = req.body;
    const data = await registerUser(username, password);
    res.success(data, 201);
  } catch (error) {
    next(error);
  }
}

export async function login(req, res, next) {
  try {
    const { username, password } = req.body;
    const data = await loginUser(username, password);
    res.success(data);
  } catch (error) {
    next(error);
  }
}

export function getMe(req, res) {
  res.success({
    id: req.user.id,
    username: req.user.username,
    role: req.user.role,
  });
}
