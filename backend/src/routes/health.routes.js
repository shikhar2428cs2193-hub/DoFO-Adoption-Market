const express = require('express');
const mongoose = require('mongoose');
const { isFirebaseInitialized } = require('../config/firebase');

const router = express.Router();

router.get('/', (req, res) => {
  const dbStatusMap = {
    0: 'disconnected',
    1: 'connected',
    2: 'connecting',
    3: 'disconnecting',
  };

  const dbState = mongoose.connection.readyState;

  res.status(200).json({
    status: 'ok',
    service: 'DoFo API v1',
    timestamp: new Date().toISOString(),
    uptime: `${Math.floor(process.uptime())}s`,
    environment: process.env.NODE_ENV || 'development',
    system: {
      nodeVersion: process.version,
      memoryUsageMB: Math.round(process.memoryUsage().rss / 1024 / 1024),
    },
    integrations: {
      database: dbStatusMap[dbState] || 'unknown',
      firebaseAdmin: isFirebaseInitialized() ? 'active' : 'demo-mode',
    },
  });
});

module.exports = router;
