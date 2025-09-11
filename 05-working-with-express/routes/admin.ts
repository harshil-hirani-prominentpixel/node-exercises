import  express, { Request, Response, NextFunction } from 'express';
import path from 'path';

import rootDir from '../utils/path';

const router = express.Router();

router.get('/add-product', (req : Request, res : Response, next : NextFunction) : void => {
    res.sendFile(path.join( rootDir, 'views', 'add-product.html'));
});

router.post('/add-product', (req : Request, res : Response, next : NextFunction) : void => {
    res.redirect('/');
});

export default router;
