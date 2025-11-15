import { Response, Request } from 'express';
import { message } from '@constants/response.message';
const controllers = require('response-standardizes');
import logger from '@src/utils/logger';
import * as userService from '@services/user-services/user.services';
import createUserSchema from '@validation/user-validation/user.validation';
import validateResource from '@middlewares/validation.middleware';

/**
 * Creates a new user in the database.
 * @param {Request} req - The Express request object.
 * @param {Response} res - The Express response object.
 * @returns {Promise<any>} - A promise that resolves to the created user document.
 * @throws {Error} - If there is an error creating the user.
 */
export const createUserController = async (
  req: Request,
  res: Response,
): Promise<any> => {
  try {
    const userData = req.body;

    await validateResource(createUserSchema);

    const user = await userService.createUserServices(userData);
    logger.info('User created successfully', user.email);
    return controllers.ResponseCreated(res, message.USER_CREATED, user);
  } catch (error: any) {
    return controllers.ResponseInternalServerError(
      res,
      message.INTERNAL_SERVER_ERROR,
      error.message,
    );
  }
};
