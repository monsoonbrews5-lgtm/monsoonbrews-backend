import { Sequelize } from "sequelize";;
import config from "./config.js";


const sequelize = new Sequelize(config.databaseUrl, {
    dialect: "postgres",
    logging: config.env === "development" ? console.log : false,
    pool: {
      max: 10,
      min: 0,
      acquire: 30000,
      idle: 10000
    }
  });
  


  try {
    await sequelize.authenticate();
    console.log("✅ PostgreSQL connection established successfully.");
  } catch (err) {
    console.error("❌ Unable to connect to the database:", err.message);
  }
  
  export default sequelize;