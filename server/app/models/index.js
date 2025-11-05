import Sequelize from "sequelize";
import dotenv from "dotenv";
import ForfaitModel from "./forfait.model.js";

dotenv.config();

const sequelize = new Sequelize(
  process.env.DB_NAME,
  process.env.DB_USER,
  process.env.DB_PASSWORD,
  {
    host: process.env.DB_HOST,
    dialect: "mysql",
    logging: false,
  }
);

const db = {};
db.Sequelize = Sequelize;
db.sequelize = sequelize;
db.Forfait = ForfaitModel(sequelize, Sequelize.DataTypes);

export default db;
