import { ChecklistTemplate } from '../models/ChecklistTemplate.js';

export async function listTemplates() {
  return ChecklistTemplate.find().sort({ tag: 1 }).lean();
}

export async function createTemplate(payload) {
  return ChecklistTemplate.create(payload);
}

export async function deleteTemplate(id) {
  return ChecklistTemplate.findByIdAndDelete(id).lean();
}