// config/routes.js
const UserRole = require('../enums/userRole');

// Configuration for routes that require specific role-based authentication
const PROTECTED_ROUTES_CONFIG = [
  {
    path: '/api/auth/get-unverified-organizers',
    target: (services) => `${services.USER_SERVICE_URL}/users/get-unverified-organizers`,
    roles: [UserRole.ADMIN],
    methods: ['GET'],
    description: 'Get list of unverified organizers (Admin only)',
    tags: ['Admin', 'Users']
  },
  {
    path: '/api/auth/approve-organizer',
    target: (services) => `${services.USER_SERVICE_URL}/users/approve-organizer`,
    roles: [UserRole.ADMIN],
    methods: ['POST'],
    description: 'Approve an organizer account (Admin only)',
    tags: ['Admin', 'Users']
  },
  {
    path: '/api/events/create-event',
    target: (services) => `${services.SYSTEM_SERVICE_URL}/events/create-event`,
    roles: [UserRole.ORGANIZER], // Fixed typo
    methods: ['POST'],
    description: 'Create a new event (Organizer only)',
    tags: ['Events', 'Organizer']
  },
  {
    path: '/api/events/update-event',
    target: (services) => `${services.SYSTEM_SERVICE_URL}/events/update-event`,
    roles: [UserRole.ORGANIZER],
    methods: ['PUT'],
    description: 'Update an existing event (Organizer only)',
    tags: ['Events', 'Organizer']
  },
  {
    path: '/api/events/approve',
    target: (services) => `${services.SYSTEM_SERVICE_URL}/events/approve`,
    roles: [UserRole.ADMIN],
    methods: ['POST'],
    description: 'Approve a pending event (Admin only)',
    tags: ['Events', 'Admin']
  },
  {
    path: '/api/events/reject',
    target: (services) => `${services.SYSTEM_SERVICE_URL}/events/reject`,
    roles: [UserRole.ADMIN],
    methods: ['POST'],
    description: 'Reject a pending event (Admin only)',
    tags: ['Events', 'Admin']
  },
  {
    path: '/api/events/get-ongoing-event-by-organizer',
    target: (services) => `${services.SYSTEM_SERVICE_URL}/events/get-ongoing-event-by-organizer`,
    roles: [UserRole.ORGANIZER],
    methods: ['GET'],
    description: 'Get ongoing events by organizer (Organizer only)',
    tags: ['Events', 'Organizer']
  },
  // Add more protected routes as needed
  {
    path: '/api/revenue/dashboard',
    target: (services) => `${services.REVENUE_SERVICE_URL}/revenue/dashboard`,
    roles: [UserRole.ADMIN, UserRole.ORGANIZER],
    methods: ['GET'],
    description: 'Get revenue dashboard data',
    tags: ['Revenue', 'Dashboard']
  },
  {
    path: '/api/users/admin/users',
    target: (services) => `${services.USER_SERVICE_URL}/users/admin/users`,
    roles: [UserRole.ADMIN],
    methods: ['GET'],
    description: 'Get all users (Admin only)',
    tags: ['Admin', 'Users']
  }
];

// Routes that don't require authentication
const PUBLIC_ROUTES = [
  {
    path: '/api/users/login',
    description: 'User login endpoint'
  },
  {
    path: '/api/users/register',
    description: 'User registration endpoint'
  },
  {
    path: '/api/users/verify-email',
    description: 'Email verification endpoint'
  },
  {
    path: '/api/users/forgot-password',
    description: 'Forgot password endpoint'
  },
  {
    path: '/api/users/reset-password',
    description: 'Reset password endpoint'
  },
  {
    path: '/api/events/public',
    description: 'Get public events (no auth required)'
  },
  {
    path: '/api/events/search',
    description: 'Search public events'
  },
  {
    path: '/',
    description: 'Health check endpoint'
  },
  {
    path: '/swagger.json',
    description: 'Swagger JSON specification'
  },
  {
    path: '/api-docs',
    description: 'Swagger UI documentation'
  }
];

// Service-specific authentication requirements
const SERVICE_AUTH_CONFIG = {
  '/api/users': {
    publicPaths: ['/login', '/register', '/verify-email', '/forgot-password', '/reset-password'],
    description: 'User management service'
  },
  '/api/events': {
    publicPaths: ['/public', '/search'],
    description: 'Event management service'
  },
  '/api/tickets': {
    publicPaths: [], // All ticket endpoints require auth
    description: 'Ticket management service'
  },
  '/api/feedback': {
    publicPaths: [], // All feedback endpoints require auth
    description: 'Feedback service'
  },
  '/api/revenue': {
    publicPaths: [], // All revenue endpoints require auth
    description: 'Revenue management service'
  },
  '/api/wallet': {
    publicPaths: [], // All wallet endpoints require auth
    description: 'Wallet management service'
  }
};

// Helper function to check if a route is public
const isPublicRoute = (path) => {
  // Check explicit public routes
  const isExplicitlyPublic = PUBLIC_ROUTES.some(route => {
    if (route.path.includes('*')) {
      const pattern = route.path.replace('*', '.*');
      return new RegExp(`^${pattern}`).test(path);
    }
    return path === route.path || path.startsWith(route.path);
  });

  if (isExplicitlyPublic) return true;

  // Check service-specific public paths
  for (const [servicePrefix, config] of Object.entries(SERVICE_AUTH_CONFIG)) {
    if (path.startsWith(servicePrefix)) {
      return config.publicPaths.some(publicPath => 
        path.includes(servicePrefix + publicPath)
      );
    }
  }

  return false;
};

// Helper function to get route authentication info
const getRouteAuthInfo = (path) => {
  // Check if it's a protected route with specific roles
  const protectedRoute = PROTECTED_ROUTES_CONFIG.find(route => path.startsWith(route.path));
  if (protectedRoute) {
    return {
      requiresAuth: true,
      roles: protectedRoute.roles,
      description: protectedRoute.description,
      type: 'role-based'
    };
  }

  // Check if it's a public route
  if (isPublicRoute(path)) {
    return {
      requiresAuth: false,
      roles: [],
      description: 'Public endpoint',
      type: 'public'
    };
  }

  // Default: requires basic authentication
  return {
    requiresAuth: true,
    roles: [], // Any authenticated user
    description: 'Requires authentication',
    type: 'basic-auth'
  };
};

// Function to resolve target URLs with service configuration
const resolveProtectedRoutes = (serviceUrls) => {
  return PROTECTED_ROUTES_CONFIG.map(route => ({
    ...route,
    target: typeof route.target === 'function' ? route.target(serviceUrls) : route.target
  }));
};

module.exports = {
  PROTECTED_ROUTES_CONFIG,
  PUBLIC_ROUTES,
  SERVICE_AUTH_CONFIG,
  isPublicRoute,
  getRouteAuthInfo,
  resolveProtectedRoutes
};