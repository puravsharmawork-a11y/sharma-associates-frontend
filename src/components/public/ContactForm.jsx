import { useState } from 'react';
import { Send, CheckCircle2 } from 'lucide-react';
import * as enquiriesApi from '../../api/enquiries.js';
import { PROJECT_CATEGORIES } from '../../utils/constants.js';

const initialState = { name: '', email: '', phone: '', projectType: '', message: '' };

export default function ContactForm() {
  const [form, setForm] = useState(initialState);
  const [status, setStatus] = useState('idle'); // idle | submitting | success | error
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('submitting');
    setError('');
    try {
      await enquiriesApi.submitEnquiry(form);
      setStatus('success');
      setForm(initialState);
    } catch (err) {
      setStatus('error');
      setError(err?.response?.data?.message || 'Something went wrong. Please try calling us instead.');
    }
  };

  if (status === 'success') {
    return (
      <div className="card-surface p-10 flex flex-col items-center text-center gap-4">
        <span className="flex h-14 w-14 items-center justify-center rounded-full bg-bronze/10 text-bronze">
          <CheckCircle2 size={26} />
        </span>
        <h3 className="font-display text-xl font-semibold">Enquiry sent</h3>
        <p className="text-graphite text-sm max-w-xs">
          Thanks for reaching out — our team will get back to you shortly.
        </p>
        <button onClick={() => setStatus('idle')} className="btn-outline mt-2">
          Send another enquiry
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="card-surface p-8 md:p-10 flex flex-col gap-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div className="flex flex-col gap-2">
          <label className="spec-label" htmlFor="name">Name</label>
          <input id="name" name="name" required value={form.name} onChange={handleChange} className="input-field" placeholder="Your full name" />
        </div>
        <div className="flex flex-col gap-2">
          <label className="spec-label" htmlFor="phone">Phone</label>
          <input id="phone" name="phone" required value={form.phone} onChange={handleChange} className="input-field" placeholder="10-digit mobile number" />
        </div>
      </div>
      <div className="flex flex-col gap-2">
        <label className="spec-label" htmlFor="email">Email</label>
        <input id="email" type="email" name="email" required value={form.email} onChange={handleChange} className="input-field" placeholder="you@example.com" />
      </div>
      <div className="flex flex-col gap-2">
        <label className="spec-label" htmlFor="projectType">Project Type</label>
        <select id="projectType" name="projectType" value={form.projectType} onChange={handleChange} className="input-field">
          <option value="">Select a category</option>
          {PROJECT_CATEGORIES.map((c) => (
            <option key={c.value} value={c.value}>{c.label}</option>
          ))}
        </select>
      </div>
      <div className="flex flex-col gap-2">
        <label className="spec-label" htmlFor="message">Message</label>
        <textarea id="message" name="message" required rows={5} value={form.message} onChange={handleChange} className="input-field resize-none" placeholder="Tell us about your project — location, size, timeline..." />
      </div>
      {error && <p className="text-sm text-red-600">{error}</p>}
      <button type="submit" disabled={status === 'submitting'} className="btn-primary justify-center disabled:opacity-60">
        {status === 'submitting' ? 'Sending…' : 'Send Enquiry'}
        <Send size={15} />
      </button>
    </form>
  );
}
