import { z } from 'zod';

const chatQueryZodSchema = z.object({
  body: z.object({
    question: z.string({ required_error: 'Question is required' }).min(3, 'Question is too short'),
  }),
});

export const AiAgentValidation = { chatQueryZodSchema };
