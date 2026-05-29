import User from '../models/User.js';
import { comparePassword, hashPassword } from '../utils/password.js';
import { signToken } from '../utils/jwt.js';

function toPublicUser(user) {
  return {
    id: user._id,
    username: user.username,
    role: user.role,
  };
}

function createAuthResponse(user) {
  const token = signToken({
    id: user._id.toString(),
    username: user.username,
    role: user.role,
  });

  return {
    token,
    user: toPublicUser(user),
  };
}

export async function registerUser(username, password) {
  const existing = await User.findOne({ username });

  if (existing) {
    const error = new Error('Username already taken');
    error.statusCode = 409;
    throw error;
  }

  const passwordHash = await hashPassword(password);
  const user = await User.create({ username, passwordHash });

  return createAuthResponse(user);
}

export async function loginUser(username, password) {
  const user = await User.findOne({ username });

  if (!user) {
    const error = new Error('Invalid username or password');
    error.statusCode = 401;
    throw error;
  }

  const isMatch = await comparePassword(password, user.passwordHash);

  if (!isMatch) {
    const error = new Error('Invalid username or password');
    error.statusCode = 401;
    throw error;
  }

  return createAuthResponse(user);
}
