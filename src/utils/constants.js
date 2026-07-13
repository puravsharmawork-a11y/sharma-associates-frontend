// Mirrors the enums defined in the backend Mongoose models —
// keep these in sync with sharma-associates-backend/src/models/*.js
export const PROJECT_CATEGORIES = [
  { value: 'residential', label: 'Residential' },
  { value: 'commercial', label: 'Commercial' },
  { value: 'industrial', label: 'Industrial' },
  { value: 'renovation', label: 'Renovation' },
  { value: 'turnkey', label: 'Turnkey' },
];

export const PROJECT_STATUSES = [
  { value: 'ongoing', label: 'Ongoing' },
  { value: 'completed', label: 'Completed' },
];

export const ENQUIRY_STATUSES = [
  { value: 'new', label: 'New' },
  { value: 'contacted', label: 'Contacted' },
  { value: 'closed', label: 'Closed' },
];

// Real Sharma Associates details, from the company profile.
export const COMPANY = {
  name: 'Sharma Associates',
  tagline: 'Builders & Turnkey Contractors — building trust, not just structures.',
  founder: 'Manoj Sharma',
  since: 2010,
  phone: '6375164541',
  phone2: '9829216301',
  email: 'sharmaassociate@gmail.com',
  address: 'B-23, Acharya Vinoba Bhave Nagar, Nursery Circle, Vaishali Nagar, Jaipur - 302021',
};
