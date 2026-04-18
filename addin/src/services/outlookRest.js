// Gets a REST callback token from Office.js (no Azure AD needed)
const getRestToken = () =>
  new Promise((resolve, reject) => {
    Office.context.mailbox.getCallbackTokenAsync({ isRest: true }, (result) => {
      if (result.status === Office.AsyncResultStatus.Succeeded) {
        resolve(result.value);
      } else {
        reject(new Error(result.error?.message || 'Failed to get token'));
      }
    });
  });

const getRestUrl = () => Office.context.mailbox.restUrl;

const restFetch = async (path, options = {}) => {
  const token   = await getRestToken();
  const baseUrl = getRestUrl();

  const res = await fetch(`${baseUrl}/v2.0${path}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
      ...options.headers,
    },
  });

  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.error?.message || `REST error ${res.status}`);
  }

  return res.json();
};

// Fetch all emails that have at least one kanban category
export const fetchKanbanMails = () => {
  const filter = [
    "categories/any(c:c eq 'Pendiente')",
    "categories/any(c:c eq 'Pausado')",
    "categories/any(c:c eq 'Culminado')",
  ].join(' or ');

  const select = 'Id,Subject,From,ReceivedDateTime,Categories';

  return restFetch(
    `/me/messages?$filter=${encodeURIComponent(filter)}&$select=${select}&$top=100&$orderby=ReceivedDateTime desc`
  );
};

// Update categories on a single email
export const updateCategories = (mailId, categories) =>
  restFetch(`/me/messages/${mailId}`, {
    method: 'PATCH',
    body: JSON.stringify({ Categories: categories }),
  });
