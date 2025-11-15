import app from "./app.js";
import { config, sequelize } from "./config/index.js";
import "./config/redis.js";

const startServer = async () => {
  try {
    await sequelize.sync({ alter: false }); // or { force: false } in production
    app.listen(config.port, () =>
      console.log(`🚀 Server running on http://localhost:${config.port}`)
    );
  } catch (error) {
    console.error("❌ Failed to start server:", error);
    process.exit(1);
  }
};

startServer();
