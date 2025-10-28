import Router from 'express';
import { getUsersController } from '../controllers/user.controller';
import { loginController, registerController } from '../controllers/auth.controller';

const router = Router();

router.post('/register', registerController );
router.post('/login', loginController);
router.get("/", getUsersController);

export default router;