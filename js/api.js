const API_URL = 'https://secure-notes-api-n1c2.onrender.com';

const getToken = () => localStorage.getItem('token');
const getUser = () => JSON.parse(localStorage.getItem('user') || 'null');

const saveSession = (token, user) => {
  localStorage.setItem('token', token);
  localStorage.setItem('user', JSON.stringify(user));
};

const logout = () => {
  localStorage.clear();
  window.location.href = 'index.html';
};

const requireLogin = (adminOnly = false) => {
  const user = getUser();
  if (!getToken() || !user) {
    window.location.href = 'index.html';
    return null;
  }
  if (adminOnly && user.role !== 'admin') {
    window.location.href = 'notes.html';
    return null;
  }
  return user;
};

async function api(path, method = 'GET', body = null) {
  const headers = { 'Content-Type': 'application/json' };
  const token = getToken();
  if (token) headers.Authorization = `Bearer ${token}`;

  let res;
  try {
    res = await fetch(API_URL + path, {
      method,
      headers,
      body: body ? JSON.stringify(body) : undefined,
    });
  } catch {
    throw new Error('Cannot reach server. It may be waking up, try again in 30 seconds.');
  }

  const data = await res.json().catch(() => ({}));

  if (!res.ok) {
    if (res.status === 401 && token) {
      logout();
    }
    const detail = data.errors ? ': ' + data.errors.join(', ') : '';
    throw new Error((data.message || 'Something went wrong') + detail);
  }
  return data;
}