const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001/api';

const apiFetch = async (path, token, options = {}) => {
  const res = await fetch(`${BASE_URL}${path}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
      ...options.headers,
    },
  });

  if (!res.ok) {
    const error = await res.json().catch(() => ({}));
    throw new Error(error.error || `Request failed: ${res.status}`);
  }

  return res.json();
};

export const fetchMails = (token) => apiFetch('/mails', token);

export const updateMailCategory = (token, mailId, payload) =>
  apiFetch(`/mails/${mailId}/category`, token, {
    method: 'PATCH',
    body: JSON.stringify(payload),
  });
