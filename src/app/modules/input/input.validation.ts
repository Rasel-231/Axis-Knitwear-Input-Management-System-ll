import { z } from 'zod';

const createInputZodSchema = z.object({
  body: z.object({
    type: z.enum(['CUTTING', 'SEWING', 'RIB'], { required_error: 'Type is required' }),
    quantity: z.number({ required_error: 'Quantity is required' }).positive('Quantity must be positive'),
    remarks: z.string().optional(),
  }),
});

const updateInputStatusZodSchema = z.object({
  body: z.object({
    status: z.enum(['PENDING', 'ACCEPTED', 'REJECTED'], { required_error: 'Status is required' }),
  }),
});

export const InputValidation = { createInputZodSchema, updateInputStatusZodSchema };
