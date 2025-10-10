import express, { Request, Response, NextFunction } from 'express';
const path = require('path');

const bodyParser = require("body-parser");

const errorController = require('./controllers/error');
const sequelize = require('./util/database');
const Product = require('./models/Product');
const User = require('./models/User');

const app = express();

app.set("view engine", "ejs");
app.set("views", "views");

const adminRoutes = require("./routes/admin");
const shopRoutes = require("./routes/shop");

app.use(bodyParser.urlencoded({ extended: false }));
app.use(express.static(path.join(__dirname, "public")));

app.use((req : Request, res : Response, next : NextFunction) => {
    User.findById(1);
});

app.use("/admin", adminRoutes);
app.use(shopRoutes);

app.use(errorController.get404);

sequelize
  .sync()
  .then((result: any) => {
    console.log(result);
    app.listen(3000);
  })
  .catch((err: any) => {
    console.log(err);
  });
