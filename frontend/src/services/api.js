import axios from 'axios';

// Use REACT_APP_API_URL if provided (for prod), otherwise rely on CRA proxy in dev
const baseURL = process.env.REACT_APP_API_URL || '/api';

const api = axios.create({ baseURL });

export default api;
