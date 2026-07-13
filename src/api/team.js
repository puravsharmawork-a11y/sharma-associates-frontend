import apiClient from './apiClient';

export const getTeam = () => apiClient.get('/team').then((res) => res.data);

export const createTeamMember = (payload) =>
  apiClient.post('/team', payload).then((res) => res.data);

export const updateTeamMember = (id, payload) =>
  apiClient.put(`/team/${id}`, payload).then((res) => res.data);

export const deleteTeamMember = (id) =>
  apiClient.delete(`/team/${id}`).then((res) => res.data);
