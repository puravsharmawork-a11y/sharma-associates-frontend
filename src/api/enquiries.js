import apiClient from './apiClient';

export const submitEnquiry = (payload) =>
  apiClient.post('/enquiries', payload).then((res) => res.data);

export const getEnquiries = (status) =>
  apiClient.get('/enquiries', { params: status ? { status } : {} }).then((res) => res.data);

export const updateEnquiryStatus = (id, status) =>
  apiClient.put(`/enquiries/${id}`, { status }).then((res) => res.data);

export const deleteEnquiry = (id) =>
  apiClient.delete(`/enquiries/${id}`).then((res) => res.data);
