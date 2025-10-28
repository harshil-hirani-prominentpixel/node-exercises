import { Sequelize } from "sequelize";
import dotenv from "dotenv";

dotenv.config();

let sequelize: Sequelize | null = null;

export const getSequelize = (): Sequelize => {
  if (!sequelize) {
    if (!process.env.DB_URL) {
      throw new Error("DB_URL is missing!");
    }
    sequelize = new Sequelize(process.env.DB_URL, { dialect: "postgres", logging:false });
  }
  return sequelize;
};
