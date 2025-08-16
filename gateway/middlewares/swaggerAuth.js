// middlewares/swaggerAuth.js
const { authenticateJWT, authorizeRole } = require('./authMiddleWare');
const UserRole = require('../enums/userRole');

/**
 * Middleware to check if user should have access to swagger documentation
 * This is a lighter check before running full JWT authentication
 */
const checkSwaggerAccess = (req, res, next) => {
  // If no auth header, return 401
  if (!req.headers.authorization) {
    return res.status(401).json({
      error: 'Authentication required',
      message: 'Please provide a valid JWT token to access API documentation',
      hint: 'Add Authorization: Bearer <your-jwt-token> header'
    });
  }
  next();
};

/**
 * Create swagger auth middleware with specific role requirements
 * @param {Array} allowedRoles - Array of allowed user roles
 * @returns {Array} Array of middleware functions
 */
const createSwaggerAuthMiddleware = (allowedRoles = []) => {
  const middlewares = [checkSwaggerAccess, authenticateJWT];
  
  // If specific roles are required, add role authorization
  if (allowedRoles.length > 0) {
    middlewares.push(authorizeRole(...allowedRoles));
  }
  
  return middlewares;
};

/**
 * Predefined swagger auth configurations for different services
 */
const swaggerAuthConfigs = {
  // Admin only access
  admin: createSwaggerAuthMiddleware([UserRole.ADMIN]),
  
  // Admin and Organizer access
  adminOrganizer: createSwaggerAuthMiddleware([UserRole.ADMIN, UserRole.ORGANAIZER]),
  
  // All authenticated users
  authenticated: createSwaggerAuthMiddleware([]),
  
  // Custom role combinations
  userManagement: createSwaggerAuthMiddleware([UserRole.ADMIN]),
  eventManagement: createSwaggerAuthMiddleware([UserRole.ADMIN, UserRole.ORGANAIZER]),
  ticketManagement: createSwaggerAuthMiddleware([UserRole.ADMIN, UserRole.ORGANAIZER]),
  feedbackManagement: createSwaggerAuthMiddleware([]), // All authenticated users
  revenueManagement: createSwaggerAuthMiddleware([UserRole.ADMIN, UserRole.ORGANAIZER])
};

/**
 * Enhanced proxy options with authentication headers
 */
const createSecureProxyOptions = (target, pathRewrite = {}) => ({
  target,
  changeOrigin: true,
  logLevel: 'debug',
  pathRewrite,
  onProxyReq: (proxyReq, req) => {
    // Forward authentication headers
    if (req.headers.authorization) {
      proxyReq.setHeader('Authorization', req.headers.authorization);
    }
    if (req.headers.accessToken) {
      proxyReq.setHeader('AccessToken', req.headers.accessToken);
    }
    if (req.traceId) {
      proxyReq.setHeader('X-Trace-Id', req.traceId);
    }
    
    // Add user context from JWT for backend services
    if (req.user) {
      proxyReq.setHeader('X-User-Id', req.user.id || '');
      proxyReq.setHeader('X-User-Role', req.user.role || '');
      proxyReq.setHeader('X-User-Email', req.user.email || '');
    }
    
    // Set forwarded prefix for proper Swagger UI rendering
    const originalUrl = req.originalUrl;
    if (originalUrl.includes('/api-docs/')) {
      const prefix = originalUrl.split('/api-docs/')[0] + '/api-docs/' + originalUrl.split('/api-docs/')[1].split('/')[0];
      proxyReq.setHeader('X-Forwarded-Prefix', prefix);
    }
  },
  onProxyRes: (proxyRes, req, res) => {
    // Add CORS headers for Swagger UI
    proxyRes.headers['Access-Control-Allow-Origin'] = '*';
    proxyRes.headers['Access-Control-Allow-Methods'] = 'GET, POST, PUT, DELETE, OPTIONS';
    proxyRes.headers['Access-Control-Allow-Headers'] = 'Origin, X-Requested-With, Content-Type, Accept, Authorization';
  },
  onError: (err, req, res) => {
    console.error('Swagger proxy error:', err.message);
    res.status(500).json({
      error: 'Documentation Service Unavailable',
      message: 'Unable to load API documentation. The service may be temporarily unavailable.',
      service: req.originalUrl
    });
  },
  timeout: 10000,
  proxyTimeout: 10000
});

/**
 * Middleware to handle swagger UI authentication errors gracefully
 */
const handleSwaggerAuthError = (err, req, res, next) => {
  if (req.originalUrl.includes('/api-docs')) {
    if (err.name === 'UnauthorizedError' || err.status === 401) {
      return res.status(401).json({
        error: 'Authentication Failed',
        message: 'Invalid or expired JWT token. Please login again.',
        redirectTo: '/login' // You can customize this based on your frontend
      });
    }
    
    if (err.name === 'ForbiddenError' || err.status === 403) {
      return res.status(403).json({
        error: 'Access Denied',
        message: 'You do not have permission to access this API documentation.',
        requiredRole: err.requiredRole || 'Unknown',
        userRole: req.user?.role || 'Unknown'
      });
    }
  }
  
  next(err);
};

module.exports = {
  checkSwaggerAccess,
  createSwaggerAuthMiddleware,
  swaggerAuthConfigs,
  createSecureProxyOptions,
  handleSwaggerAuthError
};