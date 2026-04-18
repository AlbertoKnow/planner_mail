const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/auth');
const graphService = require('../services/graphService');
const auditService = require('../services/auditService');
const logger = require('../utils/logger');

// GET /api/mails - returns emails grouped by kanban category
router.get('/', authMiddleware, async (req, res, next) => {
  try {
    const mails = await graphService.getMailsByCategory(req.accessToken);
    res.json(mails);
  } catch (err) {
    next(err);
  }
});

// PATCH /api/mails/:id/category - updates email categories (state change)
router.patch('/:id/category', authMiddleware, async (req, res, next) => {
  try {
    const { id } = req.params;
    const { categories, subject, fromState } = req.body;

    await graphService.updateMailCategories(req.accessToken, id, categories);

    auditService.logStateChange(
      'user', // will be replaced with real user identity
      id,
      subject || 'unknown',
      fromState || 'unknown',
      categories.join(',')
    );

    res.json({ success: true });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
