import { useState } from 'react';

const INITIAL_STATE = {
  title: '',
  stack: 'Express',
  errorSignature: '',
  rootCause: '',
  fixSummary: '',
  reproSteps: '',
  status: 'Suspected',
  severity: 'Medium',
  tags: '',
};

export default function BugForm({ onSubmit, submitting }) {
  const [form, setForm] = useState(INITIAL_STATE);

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const payload = {
      ...form,
      tags: form.tags
        .split(',')
        .map((t) => t.trim())
        .filter(Boolean),
    };
    await onSubmit(payload);
    setForm(INITIAL_STATE);
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-3 rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
      <h2 className="text-base font-semibold text-slate-900">Log New Postmortem</h2>

      <div className="grid gap-3 sm:grid-cols-2">
        <input
          name="title"
          value={form.title}
          onChange={handleChange}
          placeholder="Short title (e.g., CORS preflight blocked)"
          required
          className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
        />
        <input
          name="stack"
          value={form.stack}
          onChange={handleChange}
          placeholder="Stack (e.g., Express, React, MongoDB)"
          required
          className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
        />
      </div>

      <input
        name="errorSignature"
        value={form.errorSignature}
        onChange={handleChange}
        placeholder="Exact error signature or status code"
        required
        className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
      />

      <div className="grid gap-3 sm:grid-cols-2">
        <textarea
          name="rootCause"
          value={form.rootCause}
          onChange={handleChange}
          placeholder="Root cause"
          rows={2}
          required
          className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
        />
        <textarea
          name="fixSummary"
          value={form.fixSummary}
          onChange={handleChange}
          placeholder="Fix summary"
          rows={2}
          required
          className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
        />
      </div>

      <div className="grid gap-3 sm:grid-cols-3">
        <select name="status" value={form.status} onChange={handleChange} className="rounded-lg border border-slate-300 px-3 py-2 text-sm">
          <option value="Suspected">Suspected</option>
          <option value="Verified Fix">Verified Fix</option>
          <option value="Regression Risk">Regression Risk</option>
        </select>

        <select name="severity" value={form.severity} onChange={handleChange} className="rounded-lg border border-slate-300 px-3 py-2 text-sm">
          <option value="Low">Low</option>
          <option value="Medium">Medium</option>
          <option value="High">High</option>
          <option value="Critical">Critical</option>
        </select>

        <input
          name="tags"
          value={form.tags}
          onChange={handleChange}
          placeholder="Tags (comma separated)"
          className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
        />
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-800 disabled:opacity-50"
      >
        {submitting ? 'Saving...' : 'Save Postmortem'}
      </button>
    </form>
  );
}