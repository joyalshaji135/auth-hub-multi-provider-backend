// import -> express
import { Response } from 'express';
// import -> status-codes.json
import StatusCode from './locales/status-codes.json';
// import logger
import logger from '../utils/logger';

// interface ResponseData
interface ResponseData {
  status: boolean; // boolean
  message: string; // string
  statusCode: number; // number
  data?: any; // any
  err?: any; // any
}
// interface RespondOptions
interface RespondOptions {
  status: boolean; // boolean
  message: string; // string
  statusCode: number; // number
  data?: any; // any
  err?: any; // any
}

// createResponse function
const createResponse = (
  status: boolean,
  message: string,
  statusCode: number,
  data?: any,
  err?: any,
): ResponseData => ({
  status,
  message,
  statusCode,
  data,
  err,
});

// respond function used to send response to client
const respond = (
  res: any,
  { status, message, statusCode, data, err }: RespondOptions,
): Response => {
  const defaultMessage = status
    ? 'Query was successful'
    : 'Something went wrong';

  if (err) {
    console.log('error', err);
  }

  console.log(status ? 'info' : 'error', message);

  return res.status(statusCode).json({
    success: status,
    message: message || defaultMessage,
    ...(data && { data }),
  });
};

// respondSuccess function

/**
 * Sends a successful HTTP response to the client.
 *
 * @param {Response} res - The Express Response object.
 * @param {string} [message="Query was successful"] - The success message to send.
 * @param {any} [data=null] - Optional data to include in the response.
 * @returns {Response} - The Express Response object with the success response.
 */

const respondSuccess = (
  res: Response,
  message: string = 'Query was successful',
  data: any = null,
): Response => {
  const statusCode = StatusCode.OK;

  console.log('info', message);

  return res.status(statusCode).json({
    success: true,
    message,
    ...(data && { data }),
  });
};

// createResponse function
const createSuccessResponse = (
  res: Response,
  message: string = 'Query was successful',
  data: any = null,
): Response => {
  const statusCode = StatusCode.CREATED;

  console.log('info', message);

  return res.status(statusCode).json({
    success: true,
    message,
    ...(data && { data }),
  });
};

// Internal Servicer Error

/**
 * Sends an internal server error HTTP response to the client.
 *
 * @param {Response} res - The Express Response object.
 * @param {string} message - The error message to send.
 * @param {number} statusCode - The HTTP status code for the response.
 * @param {unknown} [err=null] - Optional error details to include in the response.
 * @returns {Response} - The Express Response object with the internal server error response.
 */
const respondInternalError = (
  res: Response,
  message: string = 'Something went wrong',
  data: any = null,
): Response => {
  const statusCode = StatusCode.INTERNAL_SERVER_ERROR;

  console.log('info', message);

  return res.status(statusCode).json({
    success: true,
    message,
    ...(data && { data }),
  });
};

/**
 * Sends a failure HTTP response to the client.
 *
 * @param {Response} res - The Express Response object.
 * @param {string} message - The error message to send.
 * @param {number} statusCode - The HTTP status code for the response.
 * @param {unknown} [err=null] - Optional error details to include in the response.
 * @returns {Response} - The Express Response object with the failure response.
 */
const respondFailure = (
  res: Response,
  message: string,
  statusCode: number,
  err: unknown = null,
): Response =>
  respond(res, createResponse(false, message, statusCode, null, err));

/**
 * Creates an error object with a status property.
 * @param {string} message - The error message.
 * @param {number} [statusCode=400] - The HTTP status code.
 * @returns {Error} - The error object.
 */
const respondError = (
  message: string,
  statusCode: number = StatusCode.BAD_REQUEST,
): Error => {
  const error: Error & { status?: number } = new Error(message);
  error.status = statusCode;
  logger.error('error', message);
  return error;
};

/**
 * Creates an error object with a status property of 404 when the URL is not found.
 * @returns {Error} - The error object.
 */
const urlNotFound = (): Error => {
  const message = 'URL not found, please check the documentation';
  console.log('warn', message);
  const error: Error & { status?: number } = new Error(message);
  error.status = StatusCode.NOT_FOUND;
  return error;
};

export {
  createResponse,
  createSuccessResponse,
  respond,
  respondSuccess,
  respondFailure,
  respondError,
  urlNotFound,
  respondInternalError,
};
