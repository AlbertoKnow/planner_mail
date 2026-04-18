const logger = require('../utils/logger');

// Logs state change actions for basic audit trail
const logStateChange = (userId, mailId, subject, fromState, toState) => {
  logger.info('STATE_CHANGE', {
    userId,
    mailId,
    subject,
    fromState,
    toState,
    timestamp: new Date().toISOString(),
  });
};

module.exports = { logStateChange };
