import { useState } from 'react';
import { Bug, Flame, Trash2 } from 'lucide-react';

export default function BugCard({ bug, onHit, onStatusChange, onDelete }) {
  const [actionPending, setActionPending] = useState(false);

  async function handleHit() {
    setActionPending(true);
    try {
      await onHit(bug._id);
    } finally {
      setActionPending(false);
    }
  }

  async function handleDelete() {
    if (!window.confirm('Delete this postmortem? This action cannot be undone.')) return;
    setActionPending(true);
    try {
      await onDelete(bug._id);
    } finally {
      setActionPending(false);
    }
  }

  return (
    <article className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div>
          <div className="flex items-center gap-2">
            <Bug className="h-4 w-4 text-slate-600" />
            <h3 className="font-semibold text-slate-900">{bug.title}</h3>
          </div>
          <p className="mt-1 font-mono text-xs text-rose-700">{bug.errorSignature}</p>
        </div>

        <div className="flex items-center gap-2">
          <select
            value={bug.status}
            onChange={(e) => onStatusChange(bug._id, e.target.value)}
            className="rounded-md border border-slate-300 px-2 py-1 text-xs"
          >
            <option value="Suspected">Suspected</option>
            <option value="Verified Fix">Verified Fix</option>
            <option value="Regression Risk">Regression Risk</option>
          </select>

          <button
            type="button"
            onClick={handleHit}
            disabled={actionPending}
            className="inline-flex items-center gap-1 rounded-md border border-amber-300 bg-amber-50 px-2.5 py-1 text-xs font-medium text-amber-900 hover:bg-amber-100 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <Flame className="h-3.5 w-3.5" />
            Hit +1 ({bug.hitCount})
          </button>

          <button
            type="button"
            onClick={handleDelete}
            disabled={actionPending}
            aria-label="Delete postmortem"
            className="rounded-md p-1.5 text-slate-500 hover:bg-rose-50 hover:text-rose-700 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <Trash2 className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div className="mt-3 grid gap-2 text-sm text-slate-700 sm:grid-cols-2">
        <p><span className="font-medium text-slate-900">Root cause:</span> {bug.rootCause}</p>
        <p><span className="font-medium text-slate-900">Fix:</span> {bug.fixSummary}</p>
      </div>

      <div className="mt-3 flex flex-wrap items-center gap-2 text-xs text-slate-500">
        <span className="rounded bg-slate-100 px-2 py-0.5 font-medium text-slate-700">{bug.stack}</span>
        <span className="rounded bg-slate-100 px-2 py-0.5">{bug.severity}</span>
        {bug.tags?.map((tag) => (
          <span key={tag} className="rounded bg-blue-50 px-2 py-0.5 text-blue-700">#{tag}</span>
        ))}
      </div>
    </article>
  );
}