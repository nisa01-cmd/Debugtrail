import { useEffect, useState } from 'react';
import { Trash2, ListChecks } from 'lucide-react';
import { templatesApi } from '../services/api';

const INITIAL_FORM = { name: '', tag: '', steps: '' };

export default function TemplatesPanel() {
  const [templates, setTemplates] = useState([]);
  const [form, setForm] = useState(INITIAL_FORM);
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [error, setError] = useState('');

  async function loadTemplates() {
    try {
      const data = await templatesApi.list();
      setTemplates(data.items || []);
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to load templates');
    }
  }

  useEffect(() => {
    loadTemplates();
  }, []);

  async function handleSubmit(e) {
    e.preventDefault();
    setSaving(true);
    setError('');
    try {
      const steps = form.steps
        .split('\n')
        .map((s) => s.trim())
        .filter(Boolean);
      await templatesApi.create({
        name: form.name.trim(),
        tag: form.tag.trim().toLowerCase(),
        steps,
      });
      setForm(INITIAL_FORM);
      await loadTemplates();
    } catch (err) {
      setError(
        err.response?.data?.details?.[0]?.message ||
          err.response?.data?.error ||
          'Could not save template'
      );
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(id) {
    if (!window.confirm('Delete this checklist template? This action cannot be undone.')) return;
    setDeleting(true);
    setError('');
    try {
      await templatesApi.remove(id);
      setTemplates((prev) => prev.filter((t) => t._id !== id));
    } catch (err) {
      setError(err.response?.data?.error || 'Could not delete template');
    } finally {
      setDeleting(false);
    }
  }

  return (
    <section className="space-y-4 rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
      <div className="flex items-center gap-2">
        <ListChecks className="h-5 w-5 text-slate-700" />
        <h2 className="text-base font-semibold text-slate-900">Checklist Templates</h2>
      </div>

      <form onSubmit={handleSubmit} className="space-y-3">
        <div className="grid gap-3 sm:grid-cols-2">
          <input
            value={form.name}
            onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
            placeholder="Template name (e.g., CORS Debug Checklist)"
            required
            className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
          />
          <input
            value={form.tag}
            onChange={(e) => setForm((f) => ({ ...f, tag: e.target.value }))}
            placeholder="Tag (e.g., cors)"
            required
            className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
          />
        </div>
        <textarea
          value={form.steps}
          onChange={(e) => setForm((f) => ({ ...f, steps: e.target.value }))}
          placeholder="One checklist step per line"
          rows={3}
          required
          className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
        />
        <button
          type="submit"
          disabled={saving}
          className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-800 disabled:opacity-50"
        >
          {saving ? 'Saving...' : 'Save Template'}
        </button>
      </form>

      {error && (
        <p className="rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-sm text-rose-800">
          {error}
        </p>
      )}

      {templates.length === 0 ? (
        <p className="text-sm text-slate-500">No checklist templates saved yet.</p>
      ) : (
        <div className="grid gap-3 sm:grid-cols-2">
          {templates.map((tpl) => (
            <div key={tpl._id} className="rounded-lg border border-slate-200 p-3">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h3 className="text-sm font-semibold text-slate-900">{tpl.name}</h3>
                  <span className="mt-1 inline-block rounded bg-blue-50 px-2 py-0.5 text-xs text-blue-700">
                    #{tpl.tag}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => handleDelete(tpl._id)}
                  disabled={deleting}
                  aria-label="Delete template"
                  className="rounded p-1 text-slate-500 hover:bg-rose-50 hover:text-rose-700 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
              <ol className="mt-2 list-decimal space-y-1 pl-4 text-xs text-slate-700">
                {tpl.steps.map((step, i) => (
                  <li key={i}>{step}</li>
                ))}
              </ol>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}