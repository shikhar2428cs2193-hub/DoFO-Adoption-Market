const express = require('express');
const {
  createRequest,
  getMyRequests,
  getReceivedRequests,
  updateStatus,
} = require('../controllers/adoption.controller');
const { verifyFirebaseToken } = require('../middleware/auth.middleware');
const validate = require('../middleware/validate.middleware');
const { createAdoptionSchema } = require('./validators');

const router = express.Router();

router.use(verifyFirebaseToken);

router.post('/', validate(createAdoptionSchema), createRequest);
router.get('/my-requests', getMyRequests);
router.get('/incoming', getReceivedRequests);
router.patch('/:id/status', updateStatus);

module.exports = router;
