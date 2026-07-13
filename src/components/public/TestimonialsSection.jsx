import { useEffect, useState } from 'react';
import * as testimonialsApi from '../../api/testimonials.js';
import SectionHeading from '../ui/SectionHeading.jsx';
import TestimonialCard from './TestimonialCard.jsx';
import Loader from '../ui/Loader.jsx';

// Real client testimonials from the company profile — used as fallback
// until testimonials are managed live through the admin dashboard.
const FALLBACK_TESTIMONIALS = [
  { _id: 't1', name: 'Dr Farooq Khan', role: 'Surgeon, SMS Hospital Jaipur', message: 'Sharma Associates successfully delivered our hospital project in Fatehpur, Rajasthan, with excellent craftsmanship and professionalism. Their commitment to quality and timely completion made them a trusted construction partner.' },
  { _id: 't2', name: 'Peeyush Narayan Sharma', role: 'Controller General, Ministry of Mines', message: 'From planning to handover, Sharma Associates handled every aspect of our villa project in Vaishali Prime, Jaipur, with professionalism. We are extremely satisfied with the quality and finish of our home.' },
  { _id: 't3', name: 'Dr Mahendra Dhaka', role: 'Radiologist, Perfect Diagnostic Khatipura', message: 'Sharma Associates did an outstanding job constructing our hospital. Their quality of work, professionalism, and timely execution made the entire project a smooth experience.' },
  { _id: 't4', name: 'Vijay Saini', role: 'Branch Manager, Bank of Maharashtra', message: 'We are delighted with our villa at Vaishali Prime, Jaipur, built by Sharma Associates. The construction quality, attention to detail, and timely delivery exceeded our expectations.' },
  { _id: 't5', name: 'Suresh Dulhaniya', role: 'Income Tax Department, Jaipur', message: 'From the first meeting to the final handover, Sharma Associates made the entire process smooth and stress-free. Their workmanship and commitment to quality really stood out.' },
  { _id: 't6', name: 'Vikram', role: 'GST Department, Jaipur', message: "Sharma Associates delivered exactly what they promised. The team was honest, responsive, and paid attention to every detail. We're very satisfied with the final result." },
];

export default function TestimonialsSection() {
  const [testimonials, setTestimonials] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    testimonialsApi
      .getTestimonials()
      .then((res) => setTestimonials(res.data?.length ? res.data : FALLBACK_TESTIMONIALS))
      .catch(() => setTestimonials(FALLBACK_TESTIMONIALS))
      .finally(() => setLoading(false));
  }, []);

  return (
    <section className="section bg-sand/30">
      <div className="container-page">
        <SectionHeading
          eyebrow="What Our Clients Say"
          title="Trusted by hospitals, banks and homeowners alike"
          className="mb-14"
        />
        {loading ? (
          <Loader label="Loading testimonials" />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.slice(0, 6).map((t, i) => (
              <TestimonialCard key={t._id} testimonial={t} index={i} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
