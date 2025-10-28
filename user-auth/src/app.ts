import express, { Application, urlencoded } from "express";
import { Sequelize } from "sequelize";
import user from './routes/user.routes';
import auth from './routes/auth.routes';
import { getSequelize } from "./common/config/db";

const app: Application = express();

app.use(express.json());
app.use(express.urlencoded({extended :true}));

const sequelize = getSequelize();
async() => await sequelize.sync();

app.use('/auth',auth)
app.use("/users", user);

export default app;