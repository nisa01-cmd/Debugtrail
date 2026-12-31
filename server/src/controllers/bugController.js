import * as bugService from '../services/bugService.js';

export async function getBugs(req, res, next) {
  try {
    const data = await bugService.listBugs(req.query);
    res.json(data);
  } catch (err) {
    next(err);
  }
}

export async function getBug(req, res, next) {
  try {
    const bug = await bugService.getBugById(req.params.id);
    if (!bug) return res.status(404).json({ error: 'Bug entry not found' });
    res.json(bug);
  } catch (err) {
    next(err);
  }
}

export async function postBug(req, res, next) {
  try {
    const created = await bugService.createBug(req.body);
    res.status(201).json(created);
  } catch (err) {
    next(err);
  }
}

export async function patchBug(req, res, next) {
  try {
    const updated = await bugService.updateBug(req.params.id, req.body);
    if (!updated) return res.status(404).json({ error: 'Bug entry not found' });
    res.json(updated);
  } catch (err) {
    next(err);
  }
}

export async function postBugHit(req, res, next) {
  try {
    const updated = await bugService.recordBugHit(req.params.id);
    if (!updated) return res.status(404).json({ error: 'Bug entry not found' });
    res.json(updated);
  } catch (err) {
    next(err);
  }
}

export async function removeBug(req, res, next) {
  try {
    const deleted = await bugService.deleteBug(req.params.id);
    if (!deleted) return res.status(404).json({ error: 'Bug entry not found' });
    res.status(204).send();
  } catch (err) {
    next(err);
  }
}