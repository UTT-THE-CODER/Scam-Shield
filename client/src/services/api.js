import axios from 'axios';

const api = axios.create({
  baseURL: `${import.meta.env.VITE_API_URL || ''}/api`,
  timeout: 15000,
});

export const scan = (type, value, language) =>
  api.post(`/scan/${type}`, { [type]: value, language }, { timeout: 20000 }).then((r) => r.data);
export default api;
