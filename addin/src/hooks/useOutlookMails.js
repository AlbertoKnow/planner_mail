import { useState, useEffect, useCallback } from 'react';
import { fetchKanbanMails } from '../services/outlookRest';
import { getPrimaryColumn } from '../utils/categories';

export const useOutlookMails = (officeReady) => {
  const [mails, setMails]     = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError]     = useState(null);

  const load = useCallback(async () => {
    if (!officeReady) return;
    setLoading(true);
    setError(null);
    try {
      const data = await fetchKanbanMails();
      setMails(data.value || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [officeReady]);

  useEffect(() => { load(); }, [load]);

  const grouped = mails.reduce((acc, mail) => {
    const col = getPrimaryColumn(mail.Categories);
    if (col) acc[col] = [...(acc[col] || []), mail];
    return acc;
  }, {});

  return { grouped, loading, error, reload: load };
};
