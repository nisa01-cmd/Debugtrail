import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
  headers: { 'Content-Type': 'application/json' },
});

export const bugsApi = {
  list: (params) => api.get('/bugs', { params }).then((res) => res.data),
  get: (id) => api.get(`/bugs/${id}`).then((res) => res.data),
  create: (payload) => api.post('/bugs', payload).then((res) => res.data),
  update: (id, payload) => api.patch(`/bugs/${id}`, payload).then((res) => res.data),
  hit: (id) => api.post(`/bugs/${id}/hit`).then((res) => res.data),
  remove: (id) => api.delete(`/bugs/${id}`),
};

export const templatesApi = {
  list: () => api.get('/templates').then((res) => res.data),
  create: (payload) => api.post('/templates', payload).then((res) => res.data),
  remove: (id) => api.delete(`/templates/${id}`),
};