import { useEffect, useState } from 'react';
import { Plus, Pencil, Trash2, X, Star } from 'lucide-react';
import * as projectsApi from '../../api/projects.js';
import ImageUploader from '../../components/admin/ImageUploader.jsx';
import Loader from '../../components/ui/Loader.jsx';
import EmptyState from '../../components/ui/EmptyState.jsx';
import { PROJECT_CATEGORIES, PROJECT_STATUSES } from '../../utils/constants.js';

const emptyForm = {
  title: '', category: 'residential', location: '', area: '', year: '',
  status: 'completed', featured: false, description: '', images: [],
};

export default function ManageProjects() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  const load = () => {
    setLoading(true);
    projectsApi.getProjects().then((res) => setProjects(res.data || [])).finally(() => setLoading(false));
  };

  useEffect(load, []);

  const openCreate = () => {
    setEditingId(null);
    setForm(emptyForm);
    setError('');
    setModalOpen(true);
  };

  const openEdit = (project) => {
    setEditingId(project._id);
    setForm({ ...emptyForm, ...project });
    setError('');
    setModalOpen(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError('');
    try {
      if (editingId) {
        await projectsApi.updateProject(editingId, form);
      } else {
        await projectsApi.createProject(form);
      }
      setModalOpen(false);
      load();
    } catch (err) {
      setError(err?.response?.data?.message || 'Could not save the project.');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete this project? This cannot be undone.')) return;
    await projectsApi.deleteProject(id);
    load();
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <h1 className="font-display text-2xl font-semibold">Projects</h1>
        <button onClick={openCreate} className="btn-primary text-sm px-5 py-2.5">
          <Plus size={15} />
          New Project
        </button>
      </div>

      {loading ? (
        <Loader label="Loading projects" />
      ) : projects.length === 0 ? (
        <EmptyState title="No projects yet" description="Add your first project to have it appear on the public site." />
      ) : (
        <div className="bg-paper rounded-2xl border border-charcoal/10 overflow-hidden">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left border-b border-charcoal/10 bg-sand/20">
                <th className="p-4 font-medium text-graphite">Project</th>
                <th className="p-4 font-medium text-graphite">Category</th>
                <th className="p-4 font-medium text-graphite">Location</th>
                <th className="p-4 font-medium text-graphite">Status</th>
                <th className="p-4 font-medium text-graphite"></th>
              </tr>
            </thead>
            <tbody>
              {projects.map((p) => (
                <tr key={p._id} className="border-b border-charcoal/5 last:border-0">
                  <td className="p-4 font-medium text-ink flex items-center gap-2">
                    {p.featured && <Star size={13} className="text-bronze fill-bronze" />}
                    {p.title}
                  </td>
                  <td className="p-4 capitalize text-graphite">{p.category}</td>
                  <td className="p-4 text-graphite">{p.location}</td>
                  <td className="p-4">
                    <span className={`spec-label px-2 py-1 rounded-full ${p.status === 'ongoing' ? 'bg-bronze/15 text-bronze' : 'bg-charcoal/10 text-charcoal'}`}>
                      {p.status}
                    </span>
                  </td>
                  <td className="p-4 flex items-center justify-end gap-2">
                    <button onClick={() => openEdit(p)} className="p-2 rounded-lg hover:bg-sand/50 text-graphite">
                      <Pencil size={15} />
                    </button>
                    <button onClick={() => handleDelete(p._id)} className="p-2 rounded-lg hover:bg-red-50 text-red-500">
                      <Trash2 size={15} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {modalOpen && (
        <div className="fixed inset-0 z-50 bg-ink/50 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-paper rounded-2xl w-full max-w-xl my-8">
            <div className="flex items-center justify-between p-6 border-b border-charcoal/10">
              <h2 className="font-display text-lg font-semibold">{editingId ? 'Edit Project' : 'New Project'}</h2>
              <button onClick={() => setModalOpen(false)} className="p-2 rounded-full hover:bg-sand/50">
                <X size={16} />
              </button>
            </div>
            <form onSubmit={handleSubmit} className="p-6 flex flex-col gap-4 max-h-[70vh] overflow-y-auto">
              <div className="flex flex-col gap-2">
                <label className="spec-label">Title</label>
                <input required value={form.title} onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))} className="input-field" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="flex flex-col gap-2">
                  <label className="spec-label">Category</label>
                  <select value={form.category} onChange={(e) => setForm((f) => ({ ...f, category: e.target.value }))} className="input-field">
                    {PROJECT_CATEGORIES.map((c) => <option key={c.value} value={c.value}>{c.label}</option>)}
                  </select>
                </div>
                <div className="flex flex-col gap-2">
                  <label className="spec-label">Status</label>
                  <select value={form.status} onChange={(e) => setForm((f) => ({ ...f, status: e.target.value }))} className="input-field">
                    {PROJECT_STATUSES.map((s) => <option key={s.value} value={s.value}>{s.label}</option>)}
                  </select>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="flex flex-col gap-2">
                  <label className="spec-label">Location</label>
                  <input value={form.location} onChange={(e) => setForm((f) => ({ ...f, location: e.target.value }))} className="input-field" />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="spec-label">Year</label>
                  <input value={form.year} onChange={(e) => setForm((f) => ({ ...f, year: e.target.value }))} className="input-field" />
                </div>
              </div>
              <div className="flex flex-col gap-2">
                <label className="spec-label">Area (optional)</label>
                <input value={form.area} onChange={(e) => setForm((f) => ({ ...f, area: e.target.value }))} className="input-field" placeholder="e.g. 4,200 sq. ft." />
              </div>
              <div className="flex flex-col gap-2">
                <label className="spec-label">Description</label>
                <textarea rows={4} value={form.description} onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))} className="input-field resize-none" />
              </div>
              <div className="flex flex-col gap-2">
                <label className="spec-label">Images</label>
                <ImageUploader images={form.images} onChange={(images) => setForm((f) => ({ ...f, images }))} />
              </div>
              <label className="flex items-center gap-2 text-sm text-charcoal">
                <input type="checkbox" checked={form.featured} onChange={(e) => setForm((f) => ({ ...f, featured: e.target.checked }))} />
                Feature on homepage
              </label>
              {error && <p className="text-sm text-red-600">{error}</p>}
              <div className="flex justify-end gap-3 pt-2">
                <button type="button" onClick={() => setModalOpen(false)} className="btn-outline text-sm px-5 py-2.5">Cancel</button>
                <button type="submit" disabled={saving} className="btn-primary text-sm px-5 py-2.5 disabled:opacity-60">
                  {saving ? 'Saving…' : 'Save Project'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
