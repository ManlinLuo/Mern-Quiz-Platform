import { verifyToken } from '../utils/jwt.js';

export function authenticate(req, res, next) {
  const header = req.headers.authorization;

  if (!header?.startsWith('Bearer ')) {
    res.fail('Unauthorized', 401);
    return;
  }

  try {
    const token = header.slice(7);
    const decoded = verifyToken(token);
    req.user = {
      id: decoded.id,
      username: decoded.username,
      role: decoded.role,
    };
    next();
  } catch {
    res.fail('Unauthorized', 401);
  }
}

export function requireAdmin(req, res, next) {
  if (!req.user) {
    res.fail('Unauthorized', 401);
    return;
  }

  if (req.user.role !== 'admin') {
    res.fail('Forbidden', 403);
    return;
  }

  next();
}

export default authenticate;
