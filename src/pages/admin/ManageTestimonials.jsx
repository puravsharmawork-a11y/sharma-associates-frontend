import { useEffect, useState } from 'react';
import { Plus, Pencil, Trash2, X } from 'lucide-react';
import * as testimonialsApi from '../../api/testimonials.js';
import ImageUploader from '../../components/admin/ImageUploader.jsx';
import Loader from '../../components/ui/Loader.jsx';
import EmptyState from '../../components/ui/EmptyState.jsx';

const emptyForm = { name: '', role: '', message: '', photo: '', published: true };

export default function ManageTestimonials() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  const load = () => {
    setLoading(true);
    testimonialsApi.getTestimonials(true).then((res) => setItems(res.data || [])).finally(() => setLoading(false));
  };
  useEffect(load, []);

  const openCreate = () => { setEditingId(null); setForm(emptyForm); setError(''); setModalOpen(true); };
  const openEdit = (t) => { setEditingId(t._id); setForm({ ...emptyForm, ...t }); setError(''); setModalOpen(true); };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError('');
    try {
      if (editingId) await testimonialsApi.updateTestimonial(editingId, form);
      else await testimonialsApi.createTestimonial(form);
      setModalOpen(false);
      load();
    } catch (err) {
      setError(err?.response?.data?.message || 'Could not save the testimonial.');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete this testimonial?')) return;
    await testimonialsApi.deleteTestimonial(id);
    load();
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <h1 className="font-display text-2xl font-semibold">Testimonials</h1>
        <button onClick={openCreate} className="btn-primary text-sm px-5 py-2.5"><Plus size={15} /> New Testimonial</button>
      </div>

      {loading ? <Loader label="Loading testimonials" /> : items.length === 0 ? (
        <EmptyState title="No testimonials yet" description="Add a client quote to have it appear on the public site." />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {items.map((t) => (
            <div key={t._id} className="bg-paper rounded-2xl border border-charcoal/10 p-6 flex flex-col gap-3">
              <p className="text-sm text-graphite leading-relaxed line-clamp-4">&ldquo;{t.message}&rdquo;</p>
              <div className="flex items-center justify-between mt-auto pt-2">
                <div>
                  <p className="text-sm font-semibold text-ink">{t.name}</p>
                  <p className="text-xs text-graphite">{t.role}</p>
                </div>
                <div className="flex items-center gap-1">
                  <button onClick={() => openEdit(t)} className="p-2 rounded-lg hover:bg-sand/50 text-graphite"><Pencil size={14} /></button>
                  <button onClick={() => handleDelete(t._id)} className="p-2 rounded-lg hover:bg-red-50 text-red-500"><Trash2 size={14} /></button>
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
              <h2 className="font-display text-lg font-semibold">{editingId ? 'Edit Testimonial' : 'New Testimonial'}</h2>
              <button onClick={() => setModalOpen(false)} className="p-2 rounded-full hover:bg-sand/50"><X size={16} /></button>
            </div>
            <form onSubmit={handleSubmit} className="p-6 flex flex-col gap-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="flex flex-col gap-2">
                  <label className="spec-label">Name</label>
                  <input required value={form.name} onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))} className="input-field" />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="spec-label">Role / Company</label>
                  <input value={form.role} onChange={(e) => setForm((f) => ({ ...f, role: e.target.value }))} className="input-field" />
                </div>
              </div>
              <div className="flex flex-col gap-2">
                <label className="spec-label">Message</label>
                <textarea required rows={4} value={form.message} onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))} className="input-field resize-none" />
              </div>
              <div className="flex flex-col gap-2">
                <label className="spec-label">Photo</label>
                <ImageUploader images={form.photo ? [form.photo] : []} multiple={false} onChange={(imgs) => setForm((f) => ({ ...f, photo: imgs[0] || '' }))} />
              </div>
              <label className="flex items-center gap-2 text-sm text-charcoal">
                <input type="checkbox" checked={form.published} onChange={(e) => setForm((f) => ({ ...f, published: e.target.checked }))} />
                Published (visible on site)
              </label>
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
