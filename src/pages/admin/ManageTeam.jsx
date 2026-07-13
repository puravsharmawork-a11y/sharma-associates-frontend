import { useEffect, useState } from 'react';
import { Plus, Pencil, Trash2, X } from 'lucide-react';
import * as teamApi from '../../api/team.js';
import ImageUploader from '../../components/admin/ImageUploader.jsx';
import Loader from '../../components/ui/Loader.jsx';
import EmptyState from '../../components/ui/EmptyState.jsx';

const emptyForm = { name: '', role: '', bio: '', photo: '' };

export default function ManageTeam() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  const load = () => {
    setLoading(true);
    teamApi.getTeam().then((res) => setItems(res.data || [])).finally(() => setLoading(false));
  };
  useEffect(load, []);

  const openCreate = () => { setEditingId(null); setForm(emptyForm); setError(''); setModalOpen(true); };
  const openEdit = (m) => { setEditingId(m._id); setForm({ ...emptyForm, ...m }); setError(''); setModalOpen(true); };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError('');
    try {
      if (editingId) await teamApi.updateTeamMember(editingId, form);
      else await teamApi.createTeamMember(form);
      setModalOpen(false);
      load();
    } catch (err) {
      setError(err?.response?.data?.message || 'Could not save the team member.');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('Remove this team member?')) return;
    await teamApi.deleteTeamMember(id);
    load();
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <h1 className="font-display text-2xl font-semibold">Team</h1>
        <button onClick={openCreate} className="btn-primary text-sm px-5 py-2.5"><Plus size={15} /> New Member</button>
      </div>

      {loading ? <Loader label="Loading team" /> : items.length === 0 ? (
        <EmptyState title="No team members yet" description="Add founders or key staff to feature them on the About page." />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {items.map((m) => (
            <div key={m._id} className="bg-paper rounded-2xl border border-charcoal/10 overflow-hidden">
              <div className="aspect-square bg-sand/40">
                {m.photo && <img src={m.photo} alt={m.name} className="h-full w-full object-cover" />}
              </div>
              <div className="p-4">
                <p className="font-semibold text-sm text-ink">{m.name}</p>
                <p className="text-xs text-graphite">{m.role}</p>
                <div className="flex items-center gap-1 mt-3">
                  <button onClick={() => openEdit(m)} className="p-2 rounded-lg hover:bg-sand/50 text-graphite"><Pencil size={14} /></button>
                  <button onClick={() => handleDelete(m._id)} className="p-2 rounded-lg hover:bg-red-50 text-red-500"><Trash2 size={14} /></button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {modalOpen && (
        <div className="fixed inset-0 z-50 bg-ink/50 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-paper rounded-2xl w-full max-w-lg my-8">
            <div className="flex items-center justify-between p-6 border-b border-charcoal/10">
              <h2 className="font-display text-lg font-semibold">{editingId ? 'Edit Team Member' : 'New Team Member'}</h2>
              <button onClick={() => setModalOpen(false)} className="p-2 rounded-full hover:bg-sand/50"><X size={16} /></button>
            </div>
            <form onSubmit={handleSubmit} className="p-6 flex flex-col gap-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="flex flex-col gap-2">
                  <label className="spec-label">Name</label>
                  <input required value={form.name} onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))} className="input-field" />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="spec-label">Role</label>
                  <input required value={form.role} onChange={(e) => setForm((f) => ({ ...f, role: e.target.value }))} className="input-field" />
                </div>
              </div>
              <div className="flex flex-col gap-2">
                <label className="spec-label">Bio</label>
                <textarea rows={3} value={form.bio} onChange={(e) => setForm((f) => ({ ...f, bio: e.target.value }))} className="input-field resize-none" />
              </div>
              <div className="flex flex-col gap-2">
                <label className="spec-label">Photo</label>
                <ImageUploader images={form.photo ? [form.photo] : []} multiple={false} onChange={(imgs) => setForm((f) => ({ ...f, photo: imgs[0] || '' }))} />
              </div>
              {error && <p className="text-sm text-red-600">{error}</p>}
              <div className="flex justify-end gap-3 pt-2">
                <button type="button" onClick={() => setModalOpen(false)} className="btn-outline text-sm px-5 py-2.5">Cancel</button>
                <button type="submit" disabled={saving} className="btn-primary text-sm px-5 py-2.5 disabled:opacity-60">{saving ? 'Saving…' : 'Save'}</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
