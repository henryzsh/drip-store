import * as apiBackend from './apiBackend';
import * as localBackend from './localBackend';

export const backend = import.meta.env.VITE_API_URL ? apiBackend : localBackend;
