require('dotenv').config();
const express = require('express');
const logger = require('./logger');
const { authenticateJWT, authorizeRole } = require('./middlewares/authMiddleWare');
const { createProxyMiddleware } = require('http-proxy-middleware');
const cors = require('cors');
const swaggerUi = require('swagger-ui-express');
const getSwaggerSpec = require('./swagger/schemas');
const UserRole = require('./enums/userRole')
const app = express();
const PORT = process.env.PORT;
const SYSTEM_SERVICE_URL = process.env.SYSTEM_SERVICE_URL;
const USER_SERVICE_URL = process.env.USER_SERVICE_URL;
const FEEDBACK_SERVICE_URL = process.env.FEEDBACK_SERVICE_URL;
const TICKET_SERVICE_URL = process.env.TICKET_SERVICE_URL;
const REVENUE_SERVICE_URL = process.env.REVENUE_SERVICE_URL;

const corsOptions = {
  origin: 'http://localhost:5173', // your frontend
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Origin', 'X-Requested-With', 'Content-Type', 'Accept', 'Authorization'],
};

app.use(cors(corsOptions));

// app.use((req, res, next) => {
//   res.header('Access-Control-Allow-Origin', 'http://localhost:5173');
//   res.header('Access-Control-Allow-Credentials', 'true');
//   res.header('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept, Authorization');
//   res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
//   if (req.method === 'OPTIONS') {
//     return res.sendStatus(200);
//   }
//   next();
// });

// Initialize swagger spec properly
let swaggerSpec = null;

// Initialize swagger spec on startup
async function initializeSwagger() {
  try {
    swaggerSpec = await getSwaggerSpec();
    console.log('Swagger spec initialized successfully');
  } catch (err) {
    console.error('Failed to generate Swagger spec:', err.message);
    swaggerSpec = {
      openapi: '3.0.0',
      info: {
        title: 'API Gateway Documentation',
        version: '1.0.0',
        description: 'Failed to initialize Swagger specification',
      },
      paths: {},
    };
  }
}

const swaggerOptions = {
  explorer: true,
  swaggerOptions: {
    validatorUrl: null,
    docExpansion: 'none',
    filter: true,
    showRequestHeaders: true,
  },
  customCss: `
    .swagger-ui .topbar { display: none }
    .swagger-ui .info { margin: 50px 0 }
  `,
  customSiteTitle: 'My API Documentation',
};

// Setup swagger UI with dynamic spec loading
app.use('/api-docs', swaggerUi.serve);
app.get('/api-docs', swaggerUi.setup(null, {
  ...swaggerOptions,
  swaggerOptions: {
    ...swaggerOptions.swaggerOptions,
    url: '/swagger.json'
  }
}));


app.get('/swagger.json', async (req, res) => {
  try {
    const spec = swaggerSpec || await getSwaggerSpec();
    res.setHeader('Content-Type', 'application/json');
    res.json(spec);
  } catch (error) {
    console.error('Error serving swagger.json:', error);
    res.status(500).json({
      openapi: '3.0.0',
      info: {
        title: 'API Gateway Documentation',
        version: '1.0.0',
        description: 'Error loading specification',
      },
      paths: {},
    });
  }
});

app.get('/', (req, res) => {
  res.status(200).json({
    status: 'OK',
    message: 'Gateway Service is Healthy',
    timestamp: new Date().toISOString()
  });
});

const proxyOptions = {
  changeOrigin: true,
  logLevel: 'debug',
  onProxyReq: (proxyReq, req) => {
    if (req.traceId) {
      proxyReq.setHeader('X-Trace-Id', req.traceId);
    }
    if (req.headers.authorization) {
      proxyReq.setHeader('Authorization', req.headers.authorization);
    }
    if (req.headers.accessToken) {
      proxyReq.setHeader('AccessToken', req.headers.accessToken);
    }
  },
  timeout: 60000,
  proxyTimeout: 60000
};

const protectedRoutes = [
  {
    path: '/api/auth/get-unverified-organizers',
    target: `${USER_SERVICE_URL}/users/get-unverified-organizers`,
    roles: [UserRole.ADMIN]
  },
  {
    path: '/api/auth/approve-organizer',
    target: `${USER_SERVICE_URL}/users/approve-organizer`,
    roles: [UserRole.ADMIN]
  },
  {
    path: '/api/events/create-event',
    target: `${SYSTEM_SERVICE_URL}/events/create-event`,
    roles: [UserRole.ORGANAIZER]
  },
  {
    path: '/api/events/update-event',
    target: `${SYSTEM_SERVICE_URL}/events/update-event`,
    roles: [UserRole.ORGANAIZER]
  },
  {
    path: '/api/events/approve',
    target: `${SYSTEM_SERVICE_URL}/events/approve`,
    roles: [UserRole.ADMIN]
  },
  {
    path: '/api/events/reject',
    target: `${SYSTEM_SERVICE_URL}/events/reject`,
    roles: [UserRole.ADMIN]
  },
  {
    path: '/api/events/get-ongoing-event-by-organizer',
    target: `${SYSTEM_SERVICE_URL}/events/get-ongoing-event-by-organizer`,
    roles: [UserRole.ORGANAIZER]
  }
];

protectedRoutes.forEach(({ path, target, roles }) => {
  app.use(
    path,
    authenticateJWT,
    authorizeRole(...roles),
    createProxyMiddleware({
      ...proxyOptions,
      target,
      pathRewrite: {
        [`^${path}`]: ''
      }
    })
  );
});

app.use(
  '/api/users',
  createProxyMiddleware({
    ...proxyOptions,
    target: USER_SERVICE_URL + '/users',
    pathRewrite: {
      '^/api/users': '',
    },
  })
);

app.use(
  '/api/events',
  authenticateJWT,
  createProxyMiddleware({
    ...proxyOptions,
    target: SYSTEM_SERVICE_URL + '/events',
    pathRewrite: {
      '^/api/events': '',
    },
  })
);

app.use(
  '/api/tickets',
  authenticateJWT,
  createProxyMiddleware({
    ...proxyOptions,
    target: TICKET_SERVICE_URL + '/tickets',
    pathRewrite: {
      '^/api/tickets': '',
    },
  })
);

app.use(
  '/api/revenue',
  authenticateJWT,
  createProxyMiddleware({
    ...proxyOptions,
    target: REVENUE_SERVICE_URL + '/revenue',
    pathRewrite: {
      '^/api/revenue': '',
    },
  })
);

app.use(
  '/api/wallet',
  authenticateJWT,
  createProxyMiddleware({
    ...proxyOptions,
    target: REVENUE_SERVICE_URL + '/wallet',
    pathRewrite: {
      '^/api/wallet': '',
    },
  })
);

app.use(
  '/api/feedback',
  authenticateJWT,
  createProxyMiddleware({
    ...proxyOptions,
    target: FEEDBACK_SERVICE_URL + '/feedback',
    pathRewrite: {
      '^/api/feedback': '',
    },
  })
);

// Swagger UI Proxying for individual microservices
app.use(
  '/api-docs/user',
  createProxyMiddleware({
    ...proxyOptions,
    target: USER_SERVICE_URL+'/api-docs/users',
    pathRewrite: { 
      '^/api-docs/user': ''
    },
    onProxyReq: (proxyReq, req) => {
      
      proxyReq.setHeader('X-Forwarded-Prefix', '/api-docs/user');
    }
  })
);

// Add more microservice swagger proxies as needed
app.use(
  '/api-docs/system',
  createProxyMiddleware({
    ...proxyOptions,
    target: SYSTEM_SERVICE_URL,
    pathRewrite: { 
      '^/api-docs/system': '/api-docs'
    },
    onProxyReq: (proxyReq, req) => {
      proxyReq.setHeader('X-Forwarded-Prefix', '/api-docs/system');
    }
  })
);

app.use(
  '/api-docs/feedback',
  createProxyMiddleware({
    ...proxyOptions,
    target: FEEDBACK_SERVICE_URL,
    pathRewrite: { 
      '^/api-docs/feedback': '/api-docs'
    },
    onProxyReq: (proxyReq, req) => {
      proxyReq.setHeader('X-Forwarded-Prefix', '/api-docs/feedback');
    }
  })
);

app.use(
  '/api-docs/ticket',
  createProxyMiddleware({
    ...proxyOptions,
    target: TICKET_SERVICE_URL,
    pathRewrite: { 
      '^/api-docs/ticket': '/api-docs'
    },
    onProxyReq: (proxyReq, req) => {
      proxyReq.setHeader('X-Forwarded-Prefix', '/api-docs/ticket');
    }
  })
);

app.use(
  '/api-docs/revenue',
  createProxyMiddleware({
    ...proxyOptions,
    target: REVENUE_SERVICE_URL,
    pathRewrite: { 
      '^/api-docs/revenue': '/api-docs'
    },
    onProxyReq: (proxyReq, req) => {
      proxyReq.setHeader('X-Forwarded-Prefix', '/api-docs/revenue');
    }
  })
);

app.use((req, res) => {
  res.status(404).send('Not Found');
});

// Start server and initialize swagger
async function startServer() {
  await initializeSwagger();
  app.listen(PORT, () => {
    console.log(`Gateway running on port ${PORT}`);
    console.log(`Swagger UI available at: http://localhost:${PORT}/api-docs`);
    console.log(`Swagger JSON available at: http://localhost:${PORT}/swagger.json`);
  });
}

startServer().catch(console.error);