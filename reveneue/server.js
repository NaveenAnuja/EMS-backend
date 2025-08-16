const app = require("./src/app");
const sequelize = require("./src/config/db");

const PORT = process.env.PORT || 4001;

sequelize.sync({ force: false }).then(() => {
  console.log("Database connected successfully.");
  app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
  });
});
