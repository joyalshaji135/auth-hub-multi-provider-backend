import { Router } from 'express';
import userRouter from '@routes/user-routes/user.routes';

const indexRouter: Router = Router();

indexRouter.use('/user', userRouter);

export default indexRouter;
