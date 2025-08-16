require("dotenv").config();
const app = require("./src/app");
const sequelize = require("./src/config/db");

const PORT = process.env.PORT || 5000;
app.use((err, req, res, next) => {
  console.error(err.message);
  const statusCode = err.statusCode || 500; 
  res.status(statusCode).json({ error: err.message });
});

sequelize
  .sync()
  .then(() => {
    console.log("Database synced!");
    app.listen(PORT,"0.0.0.0", () => console.log(`Server running on port ${PORT}`));
  })
  .catch((error) => console.error("Database connection failed:", error));
