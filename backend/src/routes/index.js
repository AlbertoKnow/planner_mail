const express = require('express');
const router = express.Router();

router.use('/auth', require('./auth'));
router.use('/mails', require('./mails'));

module.exports = router;
