const { admin, isFirebaseInitialized } = require('../config/firebase');
const User = require('../models/user.model');
const logger = require('../config/logger');

const verifyFirebaseToken = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({
        success: false,
        message: 'Access denied. No Bearer token provided in Authorization header.',
      });
    }

    const token = authHeader.split('Bearer ')[1].trim();

    let decodedToken = null;

    // Check if real Firebase Admin SDK is active
    if (isFirebaseInitialized()) {
      try {
        decodedToken = await admin.auth().verifyIdToken(token);
      } catch (err) {
        logger.warn(`Firebase ID token verification failed: ${err.message}`);
        return res.status(401).json({
          success: false,
          message: 'Invalid or expired Firebase ID token.',
        });
      }
    } else if (process.env.ENABLE_DEMO_AUTH === 'true') {
      // Demo authentication mode for development testing
      if (token.startsWith('demo-admin-')) {
        decodedToken = {
          uid: 'demo_admin_uid_01',
          email: 'admin@dofo.pet',
          name: 'DoFo Super Admin',
          picture: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150',
          role: 'admin',
          admin: true,
        };
      } else if (token.startsWith('demo-user-') || token === 'demo-token') {
        const customUid = token === 'demo-token' ? 'demo_user_uid_01' : token.replace('demo-user-', 'user_');
        decodedToken = {
          uid: customUid,
          email: `${customUid}@dofo.pet`,
          name: 'DoFo Animal Lover',
          picture: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150',
          role: 'user',
        };
      } else {
        // Try decoding base64 if someone passed mock jwt
        try {
          const parts = token.split('.');
          if (parts.length >= 2) {
            const payload = JSON.parse(Buffer.from(parts[1], 'base64').toString('utf8'));
            if (payload && (payload.user_id || payload.uid || payload.sub)) {
              decodedToken = {
                uid: payload.user_id || payload.uid || payload.sub,
                email: payload.email || 'user@dofo.pet',
                name: payload.name || 'Pet Lover',
                picture: payload.picture || '',
                role: payload.role || 'user',
              };
            }
          }
        } catch (e) {
          // ignore
        }
      }

      if (!decodedToken) {
        return res.status(401).json({
          success: false,
          message: 'Invalid authorization token. Use valid Firebase ID token or "demo-token" / "demo-admin-token" in demo mode.',
        });
      }
    } else {
      return res.status(500).json({
        success: false,
        message: 'Firebase Admin authentication is not configured on the server.',
      });
    }

    req.firebaseUser = decodedToken;

    // User Provisioning / Sync in MongoDB
    let user = null;
    try {
      user = await User.findOne({ firebaseUid: decodedToken.uid });

      if (!user) {
        user = await User.create({
          firebaseUid: decodedToken.uid,
          email: decodedToken.email || `${decodedToken.uid}@dofo.local`,
          displayName: decodedToken.name || decodedToken.displayName || 'Pet Parent',
          photoURL: decodedToken.picture || decodedToken.photoURL || '',
          role: decodedToken.role === 'admin' || decodedToken.admin === true ? 'admin' : 'user',
          isPremium: false,
          points: 50, // Welcome bonus points!
        });
        logger.info(`Provisioned new user: ${user.email} (${user.firebaseUid})`);
      } else {
        // Sync profile fields if updated in Firebase
        let hasChanges = false;
        if (decodedToken.picture && user.photoURL !== decodedToken.picture) {
          user.photoURL = decodedToken.picture;
          hasChanges = true;
        }
        if (decodedToken.name && user.displayName !== decodedToken.name) {
          user.displayName = decodedToken.name;
          hasChanges = true;
        }
        // Custom claims sync
        if (decodedToken.role === 'admin' && user.role !== 'admin') {
          user.role = 'admin';
          hasChanges = true;
        }
        if (hasChanges) {
          await user.save();
        }
      }
    } catch (dbErr) {
      logger.warn(`Database sync note in auth middleware: ${dbErr.message}`);
      // Fallback user object if DB is not reachable
      user = {
        _id: 'temp_' + decodedToken.uid,
        firebaseUid: decodedToken.uid,
        email: decodedToken.email,
        displayName: decodedToken.name || 'Pet Lover',
        role: decodedToken.role || 'user',
        isPremium: false,
        points: 50,
      };
    }

    req.user = user;
    next();
  } catch (error) {
    logger.error(`Auth Middleware Error: ${error.message}`);
    return res.status(500).json({
      success: false,
      message: 'Internal server authentication error',
    });
  }
};

module.exports = {
  verifyFirebaseToken,
};
