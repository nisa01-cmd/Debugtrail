import { z } from 'zod';

const statusEnum = z.enum(['Suspected', 'Verified Fix', 'Regression Risk']);
const severityEnum = z.enum(['Low', 'Medium', 'High', 'Critical']);

const tagsField = z
  .union([z.array(z.string()), z.string()])
  .optional()
  .transform((val) => {
    if (!val) return [];
    const list = Array.isArray(val) ? val : val.split(',');
    return [...new Set(list.map((t) => t.trim().toLowerCase()).filter(Boolean))].slice(0, 10);
  });

export const createBugSchema = z.object({
  title: z.string().trim().min(1, 'Title is required').max(140),
  stack: z.string().trim().min(1, 'Stack is required').max(60),
  errorSignature: z.string().trim().min(1, 'Error signature is required').max(1000),
  reproSteps: z.string().max(4000).optional().default(''),
  reproSnippet: z.string().max(8000).optional().default(''),
  rootCause: z.string().trim().min(1, 'Root cause is required').max(3000),
  fixSummary: z.string().trim().min(1, 'Fix summary is required').max(4000),
  failedAttempts: z.string().max(2000).optional().default(''),
  status: statusEnum.optional().default('Suspected'),
  severity: severityEnum.optional().default('Medium'),
  tags: tagsField,
});

export const updateBugSchema = createBugSchema.partial();

export const createTemplateSchema = z.object({
  name: z.string().trim().min(1, 'Name is required').max(100),
  tag: z.string().trim().min(1, 'Tag is required').max(50),
  steps: z
    .array(z.string().trim().min(1))
    .min(1, 'At least one step is required')
    .max(20),
});