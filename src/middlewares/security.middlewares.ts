import { Request, Response, NextFunction } from 'express';
const controller = require('response-standardizes');

// Extend Express Request interface to include custom properties
import { message } from '@constants/response.message';
interface CustomRequest extends Request {
  language?: string;
  appVersion?: string;
  deviceType?: string;
}

export const requireApiKey = (
  req: CustomRequest,
  res: Response,
  next: NextFunction,
): void => {
  if (req.originalUrl.startsWith('/uploads')) {
    return next();
  }

  const logger = controller.createAppLogger();

  const apiKey = req.header('x-api-key');
  const appVersion = req.header('x-app-version');
  const deviceType = req.header('x-app-deviceType');

  if (!apiKey) {
    return next(controller.ResponseForbidden(res, message.X_API_KEY));
  }

  logger.info(`API Key: ${apiKey}`);

  if (!appVersion) {
    return next(controller.ResponseForbidden(res, message.X_APP_VERSION));
  }

  logger.info(`App Version: ${appVersion}`);

  if (apiKey !== process.env.X_API_KEY) {
    return next(controller.ResponseForbidden(res, message.INVALID_API_KEY));
  }

  if (appVersion !== process.env.X_VERSION) {
    return next(controller.ResponseForbidden(res, message.INVALID_APP_VERSION));
  }

  req.appVersion = appVersion || '';
  req.deviceType = deviceType || '';

  return next();
};
