import apiClient from './apiClient';

export const getTestimonials = (all = false) =>
  apiClient.get('/testimonials', { params: all ? { all: true } : {} }).then((res) => res.data);

export const createTestimonial = (payload) =>
  apiClient.post('/testimonials', payload).then((res) => res.data);

export const updateTestimonial = (id, payload) =>
  apiClient.put(`/testimonials/${id}`, payload).then((res) => res.data);

export const deleteTestimonial = (id) =>
  apiClient.delete(`/testimonials/${id}`).then((res) => res.data);
