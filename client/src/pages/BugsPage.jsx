import { useEffect, useState } from 'react';
import { bugsApi } from '../services/api';
import BugForm from '../components/BugForm';
import BugCard from '../components/BugCard';
import TemplatesPanel from '../components/TemplatesPanel';

export default function BugsPage() {
  const [bugs, setBugs] = useState([]);
  const [filters, setFilters] = useState({ q: '', status: '', severity: '' });
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  async function loadBugs(nextFilters = filters) {
    setLoading(true);
    setError('');
    try {
      const params = Object.fromEntries(
        Object.entries(nextFilters).filter(([, v]) => v !== '')
      );
      const data = await bugsApi.list(params);
      setBugs(data.items || []);
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to load postmortems');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadBugs();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filters.status, filters.severity]);

  async function handleCreate(payload) {
    setSubmitting(true);
    setError('');
    try {
      await bugsApi.create(payload);
      await loadBugs();
    } catch (err) {
      setError(err.response?.data?.details?.[0]?.message || err.response?.data?.error || 'Save failed');
    } finally {
      setSubmitting(false);
    }
  }

  async function handleHit(id) {
    const updated = await bugsApi.hit(id);
    setBugs((prev) => prev.map((b) => (b._id === id ? updated : b)));
  }

  async function handleStatusChange(id, status) {
    const updated = await bugsApi.update(id, { status });
    setBugs((prev) => prev.map((b) => (b._id === id ? updated : b)));
  }

  async function handleDelete(id) {
    await bugsApi.remove(id);
    setBugs((prev) => prev.filter((b) => b._id !== id));
  }

  return (
    <main className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <header className="flex flex-wrap items-end justify-between gap-2">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">DebugTrail</h1>
          <p className="text-sm text-slate-600">Searchable bug postmortems, root causes, and hit tracking.</p>
        </div>
      </header>

      <BugForm onSubmit={handleCreate} submitting={submitting} />

      <section className="flex flex-wrap gap-2">
        <input
          value={filters.q}
          onChange={(e) => setFilters((f) => ({ ...f, q: e.target.value }))}
          onKeyDown={(e) => e.key === 'Enter' && loadBugs()}
          placeholder="Search errors, causes, fixes..."
          className="min-w-[220px] flex-1 rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
        />
        <button
          type="button"
          onClick={() => loadBugs()}
          className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-medium hover:bg-slate-50"
        >
          Search
        </button>
        <select
          value={filters.status}
          onChange={(e) => setFilters((f) => ({ ...f, status: e.target.value }))}
          className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
        >
          <option value="">All statuses</option>
          <option value="Suspected">Suspected</option>
          <option value="Verified Fix">Verified Fix</option>
          <option value="Regression Risk">Regression Risk</option>
        </select>
        <select
          value={filters.severity}
          onChange={(e) => setFilters((f) => ({ ...f, severity: e.target.value }))}
          className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
        >
          <option value="">All severities</option>
          <option value="Low">Low</option>
          <option value="Medium">Medium</option>
          <option value="High">High</option>
          <option value="Critical">Critical</option>
        </select>
      </section>

      {error && (
        <div className="rounded-lg border border-rose-200 bg-rose-50 px-4 py-2.5 text-sm text-rose-800">
          {error}
        </div>
      )}

      {loading ? (
        <p className="text-sm text-slate-500">Loading postmortems...</p>
      ) : bugs.length === 0 ? (
        <p className="rounded-xl border border-dashed border-slate-300 p-6 text-center text-sm text-slate-500">
          No matching postmortems yet.
        </p>
      ) : (
        <div className="space-y-3">
          {bugs.map((bug) => (
            <BugCard
              key={bug._id}
              bug={bug}
              onHit={handleHit}
              onStatusChange={handleStatusChange}
              onDelete={handleDelete}
            />
          ))}
        </div>
      )}
      <TemplatesPanel />
    </main>
  );
}