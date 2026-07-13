import { useEffect, useState } from 'react';
import { Trash2, Mail, Phone } from 'lucide-react';
import * as enquiriesApi from '../../api/enquiries.js';
import Loader from '../../components/ui/Loader.jsx';
import EmptyState from '../../components/ui/EmptyState.jsx';
import { ENQUIRY_STATUSES } from '../../utils/constants.js';

const STATUS_STYLES = {
  new: 'bg-bronze/15 text-bronze',
  contacted: 'bg-blue-100 text-blue-700',
  closed: 'bg-charcoal/10 text-charcoal',
};

export default function Enquiries() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('');

  const load = () => {
    setLoading(true);
    enquiriesApi.getEnquiries(filter || undefined).then((res) => setItems(res.data || [])).finally(() => setLoading(false));
  };
  useEffect(load, [filter]);

  const updateStatus = async (id, status) => {
    await enquiriesApi.updateEnquiryStatus(id, status);
    load();
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete this enquiry?')) return;
    await enquiriesApi.deleteEnquiry(id);
    load();
  };

  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
        <h1 className="font-display text-2xl font-semibold">Enquiries</h1>
        <div className="flex gap-2">
          <button onClick={() => setFilter('')} className={`px-3 py-1.5 rounded-full text-xs font-medium ${!filter ? 'bg-ink text-paper' : 'bg-sand/50 text-charcoal'}`}>All</button>
          {ENQUIRY_STATUSES.map((s) => (
            <button key={s.value} onClick={() => setFilter(s.value)} className={`px-3 py-1.5 rounded-full text-xs font-medium ${filter === s.value ? 'bg-ink text-paper' : 'bg-sand/50 text-charcoal'}`}>
              {s.label}
            </button>
          ))}
        </div>
      </div>

      {loading ? <Loader label="Loading enquiries" /> : items.length === 0 ? (
        <EmptyState title="No enquiries" description="Submissions from the contact form will show up here — and in your inbox." />
      ) : (
        <div className="flex flex-col gap-4">
          {items.map((e) => (
            <div key={e._id} className="bg-paper rounded-2xl border border-charcoal/10 p-6 flex flex-col md:flex-row md:items-start gap-4 md:gap-8">
              <div className="flex-1">
                <div className="flex items-center gap-3 flex-wrap">
                  <p className="font-semibold text-ink">{e.name}</p>
                  <span className={`spec-label px-2 py-0.5 rounded-full ${STATUS_STYLES[e.status] || STATUS_STYLES.new}`}>{e.status}</span>
                  {e.projectType && <span className="spec-label text-graphite capitalize">{e.projectType}</span>}
                </div>
                <div className="flex flex-wrap items-center gap-4 mt-2 text-xs text-graphite">
                  <a href={`mailto:${e.email}`} className="flex items-center gap-1.5 hover:text-bronze"><Mail size={12} />{e.email}</a>
                  <a href={`tel:${e.phone}`} className="flex items-center gap-1.5 hover:text-bronze"><Phone size={12} />{e.phone}</a>
                  <span>{new Date(e.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</span>
                </div>
                <p className="text-sm text-charcoal mt-3 leading-relaxed">{e.message}</p>
              </div>
              <div className="flex md:flex-col items-center md:items-end gap-2 shrink-0">
                <select
                  value={e.status}
                  onChange={(ev) => updateStatus(e._id, ev.target.value)}
                  className="input-field py-2 text-xs w-auto"
                >
                  {ENQUIRY_STATUSES.map((s) => <option key={s.value} value={s.value}>{s.label}</option>)}
                </select>
                <button onClick={() => handleDelete(e._id)} className="p-2 rounded-lg hover:bg-red-50 text-red-500">
                  <Trash2 size={15} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
