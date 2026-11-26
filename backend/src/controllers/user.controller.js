const User = require('../models/user.model');
const { admin, isFirebaseInitialized } = require('../config/firebase');
const logger = require('../config/logger');
const { successResponse, errorResponse } = require('../utils/apiResponse');

/**
 * Sync or Provision User from Firebase Auth
 * POST /api/v1/users/sync
 */
const syncUser = async (req, res, next) => {
  try {
    const { uid, email, name, picture } = req.firebaseUser;
    
    let user = await User.findOne({ firebaseUid: uid });
    if (!user) {
      user = await User.create({
        firebaseUid: uid,
        email: email || `${uid}@dofo.local`,
        displayName: name || 'Pet Parent',
        photoURL: picture || '',
        role: req.firebaseUser.role === 'admin' ? 'admin' : 'user',
        points: 50,
      });
      logger.info(`New user provisioned: ${user.email}`);
    } else {
      let changed = false;
      if (name && user.displayName !== name) {
        user.displayName = name;
        changed = true;
      }
      if (picture && user.photoURL !== picture) {
        user.photoURL = picture;
        changed = true;
      }
      if (changed) {
        await user.save();
      }
    }

    return successResponse(res, user, 'User synced successfully', 200);
  } catch (error) {
    next(error);
  }
};

/**
 * Get Current User Profile
 * GET /api/v1/users/profile
 */
const getProfile = async (req, res, next) => {
  try {
    const user = await User.findById(req.user._id);
    if (!user) {
      return errorResponse(res, 'User profile not found', 404);
    }
    return successResponse(res, user, 'Profile retrieved successfully');
  } catch (error) {
    next(error);
  }
};

/**
 * Update Current User Profile
 * PATCH /api/v1/users/profile
 */
const updateProfile = async (req, res, next) => {
  try {
    const allowedFields = ['displayName', 'phone', 'location', 'bio', 'photoURL'];
    const updates = {};

    allowedFields.forEach((field) => {
      if (req.body[field] !== undefined) {
        updates[field] = req.body[field];
      }
    });

    const updatedUser = await User.findByIdAndUpdate(
      req.user._id,
      { $set: updates },
      { new: true, runValidators: true }
    );

    if (!updatedUser) {
      return errorResponse(res, 'User not found', 404);
    }

    return successResponse(res, updatedUser, 'Profile updated successfully');
  } catch (error) {
    next(error);
  }
};

/**
 * Get User by ID (Public)
 * GET /api/v1/users/:id
 */
const getUserById = async (req, res, next) => {
  try {
    const user = await User.findById(req.params.id).select(
      'displayName photoURL role isPremium points location bio createdAt'
    );
    if (!user) {
      return errorResponse(res, 'User not found', 404);
    }
    return successResponse(res, user, 'User retrieved successfully');
  } catch (error) {
    next(error);
  }
};

/**
 * Paginated Premium-User Leaderboard
 * GET /api/v1/users/leaderboard
 * Query params: page, limit, filter ('all' | 'premium')
 */
const getLeaderboard = async (req, res, next) => {
  try {
    const page = Math.max(1, parseInt(req.query.page, 10) || 1);
    const limit = Math.min(50, Math.max(1, parseInt(req.query.limit, 10) || 10));
    const skip = (page - 1) * limit;
    const filter = req.query.filter || 'all';

    const query = { isActive: true };
    if (filter === 'premium') {
      query.isPremium = true;
    }

    const [total, users] = await Promise.all([
      User.countDocuments(query),
      User.find(query)
        .sort({ isPremium: -1, points: -1, createdAt: -1 })
        .skip(skip)
        .limit(limit)
        .select('displayName photoURL isPremium points role createdAt location')
        .lean(),
    ]);

    // Attach ranks
    const rankedUsers = users.map((u, idx) => ({
      ...u,
      rank: skip + idx + 1,
      badge: u.isPremium
        ? 'VIP Pet Champion'
        : u.points > 500
        ? 'Gold Guardian'
        : u.points > 200
        ? 'Silver Companion'
        : 'Bronze Friend',
    }));

    const totalPages = Math.ceil(total / limit) || 1;

    return successResponse(
      res,
      rankedUsers,
      'Leaderboard retrieved successfully',
      200,
      {
        pagination: {
          total,
          page,
          limit,
          totalPages,
          hasNextPage: page < totalPages,
          hasPrevPage: page > 1,
        },
      }
    );
  } catch (error) {
    next(error);
  }
};

/**
 * Update Admin Role via Firebase Custom Claims
 * POST /api/v1/users/:id/role
 * Admin only
 */
const updateUserRole = async (req, res, next) => {
  try {
    const { role } = req.body;
    if (!['user', 'admin'].includes(role)) {
      return errorResponse(res, 'Invalid role. Must be "user" or "admin"', 400);
    }

    const targetUser = await User.findById(req.params.id);
    if (!targetUser) {
      return errorResponse(res, 'Target user not found', 404);
    }

    // Set custom user claims in Firebase Admin
    if (isFirebaseInitialized() && targetUser.firebaseUid) {
      await admin.auth().setCustomUserClaims(targetUser.firebaseUid, {
        role,
        admin: role === 'admin',
      });
      logger.info(`Set Firebase custom claims for UID ${targetUser.firebaseUid}: role=${role}`);
    } else {
      logger.info(`Demo mode / Mock: Updated role to ${role} for ${targetUser.email}`);
    }

    targetUser.role = role;
    await targetUser.save();

    return successResponse(
      res,
      { id: targetUser._id, role: targetUser.role, email: targetUser.email },
      `User role updated to '${role}' with Firebase custom claims set`
    );
  } catch (error) {
    next(error);
  }
};

/**
 * Account Deletion (Also deletes Firebase User)
 * DELETE /api/v1/users/profile
 */
const deleteAccount = async (req, res, next) => {
  try {
    const userId = req.user._id;
    const firebaseUid = req.user.firebaseUid;

    // Delete user from Firebase Auth
    if (isFirebaseInitialized() && firebaseUid) {
      try {
        await admin.auth().deleteUser(firebaseUid);
        logger.info(`Deleted Firebase user with UID: ${firebaseUid}`);
      } catch (fbErr) {
        logger.warn(`Firebase user deletion note: ${fbErr.message}`);
      }
    }

    // Delete user from MongoDB
    await User.findByIdAndDelete(userId);
    logger.info(`Deleted user from MongoDB with ID: ${userId}`);

    return successResponse(res, null, 'Account and associated Firebase authentication deleted successfully');
  } catch (error) {
    next(error);
  }
};

module.exports = {
  syncUser,
  getProfile,
  updateProfile,
  getUserById,
  getLeaderboard,
  updateUserRole,
  deleteAccount,
};
