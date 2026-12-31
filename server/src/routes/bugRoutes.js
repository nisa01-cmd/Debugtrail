import { Router } from 'express';
import { validateBody } from '../middleware/validate.js';
import { createBugSchema, updateBugSchema } from '../validators/schemas.js';
import {
  getBugs,
  getBug,
  postBug,
  patchBug,
  postBugHit,
  removeBug,
} from '../controllers/bugController.js';

export const bugRouter = Router();

bugRouter.get('/', getBugs);
bugRouter.get('/:id', getBug);
bugRouter.post('/', validateBody(createBugSchema), postBug);
bugRouter.patch('/:id', validateBody(updateBugSchema), patchBug);
bugRouter.post('/:id/hit', postBugHit);
bugRouter.delete('/:id', removeBug);