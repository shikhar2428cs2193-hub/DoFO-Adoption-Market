const authorize = (allowedRoles = ['admin']) => {
  return (req, res, next) => {
    if (!req.user && !req.firebaseUser) {
      return res.status(401).json({
        success: false,
        message: 'Authentication required before checking roles.',
      });
    }

    const userRole = (req.user && req.user.role) || (req.firebaseUser && req.firebaseUser.role) || 'user';
    const hasAdminClaim = req.firebaseUser && (req.firebaseUser.admin === true || req.firebaseUser.role === 'admin');

    if (allowedRoles.includes(userRole) || (allowedRoles.includes('admin') && hasAdminClaim)) {
      return next();
    }

    return res.status(403).json({
      success: false,
      message: `Access forbidden: Required role [${allowedRoles.join(', ')}]. Current role: '${userRole}'.`,
    });
  };
};

module.exports = {
  authorize,
};
