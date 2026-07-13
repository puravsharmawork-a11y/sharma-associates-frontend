import apiClient from './apiClient';

export const getProjects = (params = {}) =>
  apiClient.get('/projects', { params }).then((res) => res.data);

export const getProject = (idOrSlug) =>
  apiClient.get(`/projects/${idOrSlug}`).then((res) => res.data);

export const createProject = (payload) =>
  apiClient.post('/projects', payload).then((res) => res.data);

export const updateProject = (id, payload) =>
  apiClient.put(`/projects/${id}`, payload).then((res) => res.data);

export const deleteProject = (id) =>
  apiClient.delete(`/projects/${id}`).then((res) => res.data);
