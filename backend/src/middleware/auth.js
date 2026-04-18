const logger = require('../utils/logger');

// Validates that the request has a Bearer token from Azure AD
// The token is forwarded to Graph API calls on behalf of the user (OBO flow)
const authMiddleware = (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'Missing or invalid authorization header' });
  }

  req.accessToken = authHeader.split(' ')[1];
  next();
};

module.exports = authMiddleware;
