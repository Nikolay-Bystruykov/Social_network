import axios from 'axios';

const apiClient = axios.create({
  baseURL: 'http://localhost:3000',
});

export const login = async (data) => {
  const res = await apiClient.post('/auth/login', data);
  return res.data;
};

export const register = async (data) => {
  const res = await apiClient.post('/auth/register', data);
  return res.data;
};

export const getPosts = async () => {
  const res = await apiClient.get('/posts');
  return res.data;
};

export const createPost = async (post) => {
  const res = await apiClient.post('/posts', post);
  return res.data;
};