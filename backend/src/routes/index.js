const express = require('express');
const healthRoutes = require('./health.routes');
const userRoutes = require('./user.routes');
const petRoutes = require('./pet.routes');
const adoptionRoutes = require('./adoption.routes');

const router = express.Router();

// Mount API v1 endpoints
router.use('/health', healthRoutes);
router.use('/users', userRoutes);
router.use('/pets', petRoutes);
router.use('/adoptions', adoptionRoutes);

module.exports = router;
