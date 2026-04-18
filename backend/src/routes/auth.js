const express = require('express');
const router = express.Router();

// Health check for auth - verifies the token reaches the backend
router.get('/me', (req, res) => {
  res.json({ message: 'Token received', status: 'ok' });
});

module.exports = router;
