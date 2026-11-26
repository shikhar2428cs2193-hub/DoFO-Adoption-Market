const express = require('express');
const {
  syncUser,
  getProfile,
  updateProfile,
  getUserById,
  getLeaderboard,
  updateUserRole,
  deleteAccount,
} = require('../controllers/user.controller');
const { verifyFirebaseToken } = require('../middleware/auth.middleware');
const { authorize } = require('../middleware/roles.middleware');
const validate = require('../middleware/validate.middleware');
const { updateProfileSchema, updateUserRoleSchema } = require('./validators');

const router = express.Router();

// Public routes
router.get('/leaderboard', getLeaderboard);
router.get('/:id', getUserById);

// Authenticated routes
router.use(verifyFirebaseToken);

router.post('/sync', syncUser);
router.get('/profile', getProfile);
router.patch('/profile', validate(updateProfileSchema), updateProfile);
router.delete('/profile', deleteAccount);

// Admin-only routes (Firebase custom claims update)
router.post('/:id/role', authorize(['admin']), validate(updateUserRoleSchema), updateUserRole);

module.exports = router;
