import express, { Request, Response,  NextFunction } from "express";
import path from "path";
import rootDir from '../utils/path';

const router = express.Router();

router.get('/', (req : Request, res : Response, next : NextFunction) : void => {
    res.sendFile(path.join(rootDir, 'views', 'shop.html')); // __dirname for absolute path in this project
});

export default router;