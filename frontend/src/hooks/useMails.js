import { useState, useEffect, useCallback } from 'react';
import { fetchMails } from '../services/api';
import { getPrimaryColumn } from '../utils/categories';

export const useMails = (accessToken) => {
  const [mails, setMails]     = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError]     = useState(null);

  const load = useCallback(async () => {
    if (!accessToken) return;
    setLoading(true);
    setError(null);
    try {
      const data = await fetchMails(accessToken);
      setMails(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [accessToken]);

  useEffect(() => { load(); }, [load]);

  // Group mails by their primary kanban column
  const grouped = mails.reduce((acc, mail) => {
    const col = getPrimaryColumn(mail.categories);
    if (col) {
      acc[col] = [...(acc[col] || []), mail];
    }
    return acc;
  }, {});

  return { grouped, loading, error, reload: load };
};
