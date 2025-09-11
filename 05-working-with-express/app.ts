import express, { Request, Response, NextFunction } from "express";
import path from "path";
import bodyParser from 'body-parser';

import adminRoutes from './routes/admin';
import shopRoutes from './routes/shop';

const app = express();

// const adminRoutes = require('./routes/admin');
// const shopRoutes = require('./routes/shop'); 

app.use(bodyParser.urlencoded({extended: false}));
app.use(express.static(path.join(__dirname, 'public'))); // static file serving


app.use('/admin',adminRoutes); 
app.use(shopRoutes);

app.use((req : Request, res : Response, next : NextFunction) : void => {
    res.status(404).sendFile(path.join(__dirname, 'views', '404.html'));
});

app.listen(3000);


