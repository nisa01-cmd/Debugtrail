import { Router } from 'express';
import { validateBody } from '../middleware/validate.js';
import { createTemplateSchema } from '../validators/schemas.js';
import * as templateService from '../services/templateService.js';

export const templateRouter = Router();

templateRouter.get('/', async (req, res, next) => {
  try {
    const items = await templateService.listTemplates();
    res.json({ items });
  } catch (err) {
    next(err);
  }
});

templateRouter.post('/', validateBody(createTemplateSchema), async (req, res, next) => {
  try {
    const created = await templateService.createTemplate(req.body);
    res.status(201).json(created);
  } catch (err) {
    next(err);
  }
});

templateRouter.delete('/:id', async (req, res, next) => {
  try {
    const deleted = await templateService.deleteTemplate(req.params.id);
    if (!deleted) return res.status(404).json({ error: 'Template not found' });
    res.status(204).send();
  } catch (err) {
    next(err);
  }
});