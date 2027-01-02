// Shared HTTP client used by every module.
import { useCallback, useEffect, useRef, useState } from 'react';

const BASE_URL = import.meta.env.VITE_API_URL || '/api';
const REFRESH_MS = 10000;

// Returns the "data" part of the server's reply, or throws its error message
export async function apiRequest(path, method = 'GET', body) {
  let response;
  let result;
  try {
    response = await fetch(`${BASE_URL}/${path}`, {
      method,
      credentials: 'include', // sends the login cookie
      ...(method !== 'GET' && {
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body ?? {})
      })
    });
    result = await response.json();
  } catch {
    throw new Error('Cannot reach the server. Please try again.');
  }
  if (!response.ok) {
    const error = new Error(result.message || 'Something went wrong.');
    error.status = response.status;
    throw error;
  }
  return result.data;
}

const toDateKey = (date = new Date()) =>
  [date.getFullYear(), date.getMonth() + 1, date.getDate()]
    .map((part) => String(part).padStart(2, '0'))
    .join('-');

// An unfinished workout is Pending on its day and Missed after it
const withStatus = (item) => ({
  ...item,
  status: item.status ?? (item.date === toDateKey() ? 'Pending' : 'Missed')
});

// Loads a list and keeps it fresh: every 10 seconds and when the window is focused
export function useServerList(path, key = path) {
  const [items, setItems] = useState([]);
  const [error, setError] = useState('');
  const latest = useRef(0);

  const reload = useCallback(async () => {
    const id = ++latest.current;
    try {
      const data = await apiRequest(path);
      if (id !== latest.current) return; // an older reply arrived late
      setItems(path === 'workouts' ? data[key].map(withStatus) : data[key]);
      setError('');
    } catch (problem) {
      if (id === latest.current) setError(problem.message);
    }
  }, [path, key]);

  useEffect(() => {
    const first = setTimeout(reload);
    const timer = setInterval(reload, REFRESH_MS);
    window.addEventListener('focus', reload);
    return () => {
      clearTimeout(first);
      clearInterval(timer);
      window.removeEventListener('focus', reload);
    };
  }, [reload]);

  return { items, error, reload };
}
