import { BugEntry } from '../models/BugEntry.js';

export async function listBugs({ q, status, severity, tag, page = 1, limit = 20 }) {
  const filter = {};
  if (status) filter.status = status;
  if (severity) filter.severity = severity;
  if (tag) filter.tags = tag.trim().toLowerCase();

  const safeLimit = Math.min(Math.max(Number(limit) || 20, 1), 100);
  const safePage = Math.max(Number(page) || 1, 1);
  const skip = (safePage - 1) * safeLimit;

  let query = BugEntry.find(filter);
  let sort = { updatedAt: -1 };

  if (q && q.trim()) {
    filter.$text = { $search: q.trim() };
    query = BugEntry.find(filter, { score: { $meta: 'textScore' } });
    sort = { score: { $meta: 'textScore' }, updatedAt: -1 };
  }

  const [items, total] = await Promise.all([
    query.sort(sort).skip(skip).limit(safeLimit).lean(),
    BugEntry.countDocuments(filter),
  ]);

  return {
    items,
    pagination: {
      page: safePage,
      limit: safeLimit,
      total,
      totalPages: Math.ceil(total / safeLimit) || 1,
    },
  };
}

export async function getBugById(id) {
  return BugEntry.findById(id).lean();
}

export async function createBug(payload) {
  return BugEntry.create(payload);
}

export async function updateBug(id, payload) {
  return BugEntry.findByIdAndUpdate(id, payload, {
    new: true,
    runValidators: true,
  }).lean();
}

export async function recordBugHit(id) {
  return BugEntry.findByIdAndUpdate(
    id,
    {
      $inc: { hitCount: 1 },
      $set: { lastHitAt: new Date() },
    },
    { new: true }
  ).lean();
}

export async function deleteBug(id) {
  return BugEntry.findByIdAndDelete(id).lean();
}