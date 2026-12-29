import axios from 'axios';

export const httpClient = axios.create({
  baseURL: '/api',
  timeout: 12000,
  withCredentials: true,
  headers: {
    Accept: 'application/json',
    'X-Requested-With': 'XMLHttpRequest',
  },
});
