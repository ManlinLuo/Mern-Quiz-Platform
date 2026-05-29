import { z } from 'zod';

const requiredTrimmedString = (message) =>
  z.string().trim().min(1, message);

const correctAnswerSchema = z
  .union([
    z.number(),
    z.string().trim().min(1, 'Correct answer is required'),
  ])
  .transform((value) => Number(value))
  .refine((value) => Number.isInteger(value) && value >= 0 && value <= 3, {
    message: 'Correct answer must be between 0 and 3',
  });

export const questionOptionSchema = requiredTrimmedString('Option is required');

export const questionSchema = z.object({
  text: requiredTrimmedString('Question text is required'),
  options: z
    .array(questionOptionSchema)
    .length(4, 'Question must have exactly 4 options'),
  correctAnswer: correctAnswerSchema,
  category: requiredTrimmedString('Category is required'),
  isActive: z.boolean().default(true),
});

export const questionDefaultValues = {
  text: '',
  options: ['', '', '', ''],
  correctAnswer: 0,
  category: '',
  isActive: true,
};
