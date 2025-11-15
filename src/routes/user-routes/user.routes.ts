import Router from 'express';
import * as userController from '@controllers/user-controllers/user.controllers';

const userRouter = Router();

userRouter.post(
    '/create-user',
    userController.createUserController
);

export default userRouter;