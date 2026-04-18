const { Client } = require('@microsoft/microsoft-graph-client');

// Returns a Graph client authenticated with the user's access token
const getGraphClient = (accessToken) => {
  return Client.init({
    authProvider: (done) => done(null, accessToken),
  });
};

// Fetch emails that have at least one of the kanban categories
const getMailsByCategory = async (accessToken) => {
  const client = getGraphClient(accessToken);

  const response = await client
    .api('/me/messages')
    .select('id,subject,from,receivedDateTime,categories')
    .filter("categories/any(c: c eq 'Pendiente' or c eq 'Pausado' or c eq 'Culminado')")
    .orderby('receivedDateTime desc')
    .top(100)
    .get();

  return response.value;
};

// Update the categories of a single email
const updateMailCategories = async (accessToken, mailId, categories) => {
  const client = getGraphClient(accessToken);

  await client
    .api(`/me/messages/${mailId}`)
    .patch({ categories });
};

module.exports = { getMailsByCategory, updateMailCategories };
