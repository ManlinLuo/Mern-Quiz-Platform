import { validationResult } from 'express-validator';

export function validateRequest(req, res, next) {
  const errors = validationResult(req);

  if (!errors.isEmpty()) {
    const message = errors.array()[0]?.msg || 'Validation failed';
    res.fail(message, 400);
    return;
  }

  next();
}

export default validateRequest;
