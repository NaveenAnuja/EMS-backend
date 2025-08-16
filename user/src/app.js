const express = require('express');
const session = require("express-session");
const cors = require("cors");
const helmet = require("helmet");
const bodyParser = require("body-parser");
const rateLimit = require("express-rate-limit");
require("dotenv").config();
const swaggerUi = require('swagger-ui-express');
const swaggerSpec = require('../swagger/schemas');
const routes = require('./routes/user.routes');


const app = express();
app.use(helmet({
  contentSecurityPolicy: {
    directives: {
      ...helmet.contentSecurityPolicy.getDefaultDirectives(),
      "script-src": ["'self'", "'unsafe-inline'"],
      "style-src": ["'self'", "'unsafe-inline'"],
      "img-src": ["'self'", "data:"],
      "font-src": ["'self'", "data:"]
    },
  },
}));
app.use(express.json());
app.use(
  session({
    secret: "some-secret",
    resave: false,
    saveUninitialized: true,
   
  })
);



app.use(cors({ origin: 'http://localhost:5173' }));
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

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

app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec, swaggerOptions));
app.get('/swagger.json', (req, res) => {
  res.setHeader('Content-Type', 'application/json');
  res.send(swaggerSpec);
});
app.use("/users", routes);
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,
});
app.use(limiter);


module.exports = app;