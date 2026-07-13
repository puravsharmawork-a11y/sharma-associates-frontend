import { useEffect, useState } from 'react';
import { Plus, Pencil, Trash2, X } from 'lucide-react';
import * as servicesApi from '../../api/services.js';
import Loader from '../../components/ui/Loader.jsx';
import EmptyState from '../../components/ui/EmptyState.jsx';

const emptyForm = { title: '', description: '' };

export default function ManageServices() {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  const load = () => {
    setLoading(true);
    servicesApi.getServices().then((res) => setServices(res.data || [])).finally(() => setLoading(false));
  };
  useEffect(load, []);

  const openCreate = () => { setEditingId(null); setForm(emptyForm); setError(''); setModalOpen(true); };
  const openEdit = (s) => { setEditingId(s._id); setForm({ ...emptyForm, ...s }); setError(''); setModalOpen(true); };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError('');
    try {
      if (editingId) await servicesApi.updateService(editingId, form);
      else await servicesApi.createService(form);
      setModalOpen(false);
      load();
    } catch (err) {
      setError(err?.response?.data?.message || 'Could not save the service.');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete this service?')) return;
    await servicesApi.deleteService(id);
    load();
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <h1 className="font-display text-2xl font-semibold">Services</h1>
        <button onClick={openCreate} className="btn-primary text-sm px-5 py-2.5">
          <Plus size={15} /> New Service
        </button>
      </div>

      {loading ? <Loader label="Loading services" /> : services.length === 0 ? (
        <EmptyState title="No services yet" description="Add a service line to have it appear on the public site." />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {services.map((s) => (
            <div key={s._id} className="bg-paper rounded-2xl border border-charcoal/10 p-6 flex flex-col gap-3">
              <h3 className="font-display font-semibold text-ink">{s.title}</h3>
              <p className="text-sm text-graphite leading-relaxed line-clamp-3">{s.description}</p>
              <div className="flex items-center gap-2 mt-auto pt-2">
                <button onClick={() => openEdit(s)} className="p-2 rounded-lg hover:bg-sand/50 text-graphite"><Pencil size={14} /></button>
                <button onClick={() => handleDelete(s._id)} className="p-2 rounded-lg hover:bg-red-50 text-red-500"><Trash2 size={14} /></button>
              </div>
            </div>
          ))}
        </div>
      )}

      {modalOpen && (
        <div className="fixed inset-0 z-50 bg-ink/50 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-paper rounded-2xl w-full max-w-lg">
            <div className="flex items-center justify-between p-6 border-b border-charcoal/10">
              <h2 className="font-display text-lg font-semibold">{editingId ? 'Edit Service' : 'New Service'}</h2>
              <button onClick={() => setModalOpen(false)} className="p-2 rounded-full hover:bg-sand/50"><X size={16} /></button>
            </div>
            <form onSubmit={handleSubmit} className="p-6 flex flex-col gap-4">
              <div className="flex flex-col gap-2">
                <label className="spec-label">Title</label>
                <input required value={form.title} onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))} className="input-field" />
              </div>
              <div className="flex flex-col gap-2">
                <label className="spec-label">Description</label>
                <textarea required rows={4} value={form.description} onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))} className="input-field resize-none" />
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
