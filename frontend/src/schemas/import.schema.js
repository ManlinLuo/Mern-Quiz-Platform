import { z } from 'zod';
import { questionSchema } from './question.schema.js';

export const importedQuestionSchema = questionSchema.omit({ isActive: true }).extend({
  isActive: z.boolean().optional(),
});

export const importedQuestionsSchema = z
  .array(importedQuestionSchema)
  .min(1, 'Provide at least one question to import');

export const questionsJsonSchema = z
  .string()
  .trim()
  .min(1, 'Questions JSON is required')
  .transform((value, ctx) => {
    try {
      return JSON.parse(value);
    } catch {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: 'Questions JSON must be valid JSON',
      });
      return z.NEVER;
    }
  })
  .pipe(importedQuestionsSchema);

export const importQuestionsSchema = z.object({
  questionsJson: questionsJsonSchema,
});

export const importQuestionsDefaultValues = {
  questionsJson: '',
};
