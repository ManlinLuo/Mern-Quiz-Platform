import { body, param, query } from 'express-validator';

const questionBodyValidation = [
  body('text').trim().notEmpty().withMessage('Question text is required'),
  body('options')
    .isArray({ min: 4, max: 4 })
    .withMessage('Question must have exactly 4 options'),
  body('options.*')
    .isString()
    .withMessage('Each option must be a string')
    .trim()
    .notEmpty()
    .withMessage('Each option is required'),
  body('correctAnswer')
    .isInt({ min: 0, max: 3 })
    .withMessage('Correct answer must be between 0 and 3')
    .toInt(),
  body('category').trim().notEmpty().withMessage('Category is required'),
  body('isActive')
    .optional()
    .isBoolean()
    .withMessage('isActive must be true or false')
    .toBoolean(),
];

const bulkImportQuestionValidation = [
  body('questions')
    .isArray({ min: 1 })
    .withMessage('Questions must be a non-empty array'),
  body('questions.*.text')
    .trim()
    .notEmpty()
    .withMessage('Question text is required'),
  body('questions.*.options')
    .isArray({ min: 4, max: 4 })
    .withMessage('Question must have exactly 4 options'),
  body('questions.*.options.*')
    .isString()
    .withMessage('Each option must be a string')
    .trim()
    .notEmpty()
    .withMessage('Each option is required'),
  body('questions.*.correctAnswer')
    .isInt({ min: 0, max: 3 })
    .withMessage('Correct answer must be between 0 and 3')
    .toInt(),
  body('questions.*.category')
    .trim()
    .notEmpty()
    .withMessage('Category is required'),
  body('questions.*.isActive')
    .optional()
    .isBoolean()
    .withMessage('isActive must be true or false')
    .toBoolean(),
];

export const adminQuestionIdValidation = [
  param('id').isMongoId().withMessage('Question id must be a valid MongoDB id'),
];

export const listAdminQuestionsValidation = [
  query('category')
    .optional()
    .trim()
    .notEmpty()
    .withMessage('Category cannot be empty'),
  query('isActive')
    .optional()
    .isBoolean()
    .withMessage('isActive must be true or false')
    .toBoolean(),
];

export const createAdminQuestionValidation = questionBodyValidation;

export const bulkImportAdminQuestionsValidation = bulkImportQuestionValidation;

export const updateAdminQuestionValidation = [
  ...adminQuestionIdValidation,
  ...questionBodyValidation,
];

export const deleteAdminQuestionValidation = adminQuestionIdValidation;

export const toggleAdminQuestionValidation = adminQuestionIdValidation;
