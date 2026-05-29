import { body } from 'express-validator';

export const startQuizValidation = [
  body('category').trim().notEmpty().withMessage('Category is required'),
];

export const submitQuizValidation = [
  body('category').trim().notEmpty().withMessage('Category is required'),
  body('answers')
    .isArray({ min: 1 })
    .withMessage('Answers must be a non-empty array'),
  body('answers.*.questionId')
    .isMongoId()
    .withMessage('Each answer must include a valid questionId'),
  body('answers.*.selectedAnswer')
    .isInt({ min: 0, max: 3 })
    .withMessage('Selected answer must be between 0 and 3')
    .toInt(),
];
