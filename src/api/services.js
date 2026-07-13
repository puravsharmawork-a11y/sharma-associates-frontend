import apiClient from './apiClient';

export const getServices = () => apiClient.get('/services').then((res) => res.data);

export const getService = (idOrSlug) =>
  apiClient.get(`/services/${idOrSlug}`).then((res) => res.data);

export const createService = (payload) =>
  apiClient.post('/services', payload).then((res) => res.data);

export const updateService = (id, payload) =>
  apiClient.put(`/services/${id}`, payload).then((res) => res.data);

export const deleteService = (id) =>
  apiClient.delete(`/services/${id}`).then((res) => res.data);
