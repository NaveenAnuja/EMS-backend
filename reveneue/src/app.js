const express = require("express");
const cors = require("cors");
const swaggerUi = require('swagger-ui-express');
const swaggerSpec = require('../swagger/schemas');
const revenueRoutes = require("./routes/revenue.routes");
const walletRoutes = require("./routes/wallet.routes")

require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());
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

app.use("/revenue", revenueRoutes);
app.use("/wallet" , walletRoutes);

module.exports = app;