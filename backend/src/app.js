const express = require('express');
const cors = require('cors');
const config = require('./config');
const logger = require('./utils/logger');
const routes = require('./routes');
const errorHandler = require('./middleware/errorHandler');

const app = express();

app.use(cors({ origin: config.cors.frontendUrl }));
app.use(express.json());

app.use('/api', routes);

// Health check
app.get('/health', (req, res) => res.json({ status: 'ok' }));

app.use(errorHandler);

app.listen(config.server.port, () => {
  logger.info(`Backend running on port ${config.server.port}`);
});
