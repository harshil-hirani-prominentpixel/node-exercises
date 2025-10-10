import { Sequelize } from "sequelize";

const sequelize = new Sequelize('ecommerce', 'harshil', 'Harshil@123', { 
    dialect : 'postgres', 
    host : 'localhost'
 });

module.exports = sequelize;


