// Import Express and its types
import express, { Request, Response, NextFunction } from 'express';
// import -> helmet
import helmet from 'helmet';
// import -> cors
import cors from 'cors';
// import -> express-rate-limit
import rateLimit from 'express-rate-limit';
// import -> body-parser
import bodyParser from 'body-parser';
// import -> response in helpers folder response.ts
import { respond } from './src/helpers/response.helpers';
// import -> main routes
import routes from './src/routes/index.routes';
// import -> i18n
import i18n from './src/config/i18n.config';
// config ->
import config from '@src/config/config';

// Set Rate Limit
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 1800, // Limit each IP to 100 requests per windowMs
  standardHeaders: true, // Return rate limit info in the `RateLimit-*` headers
  legacyHeaders: false, // Disable the `X-RateLimit-*` headers
});

const expressApp = express(); // Create an Express Application

// Apply middleware
expressApp.use(helmet()); // Apply security headers
expressApp.use(helmet.hidePoweredBy()); // Hide the "X-Powered-By" header

// Parse request body
expressApp.use(bodyParser.urlencoded({ extended: true })); // Parse URL-encoded requests
expressApp.use(bodyParser.json()); // Parse JSON requests
expressApp.use(limiter); // Apply rate limiting

// use -> cors
// cors Option
const corsOptions: cors.CorsOptions = {
  origin: config.CLIENT_API, // Allow the client to make requests from this origin
  credentials: true, // Allow the client to send credentials (e.g., cookies) with requests
  allowedHeaders: ['Content-Type', 'X-Auth-Token', 'x-api-key', 'x-version'], // Expose specific headers
  methods: ['GET', 'POST', 'PUT', 'DELETE'], // Allow specific HTTP methods
  preflightContinue: false, // Disable preflight requests
};
console.log();

// Enable CORS
expressApp.use(cors(corsOptions));

// Handle preflight requests (OPTIONS)
// expressApp.options("*", cors(corsOptions));
expressApp.use(i18n.init);

expressApp.use(
  '/api',
  routes,
  (err: any, req: Request, res: Response, next: NextFunction) => {
    console.log(err, 'error');
    const status = err.status || 400;
    // respond(res, createResponse(false, err.message, status));
    return respond(res, {
      status: false,
      message: err.message,
      statusCode: status,
    });
  },
);

expressApp.use((err: any, _req: any, res: any, next: any) => {
  if (res.headersSent) {
    return next(err);
  }
  const error = err;
  const status = err.statusCode || err.status || 500;
  console.error(err);
  if (error.message) {
    // Error with a message Argument are respond(res, {
    //   status: false,
    //   message: error.message,
    //   statusCode: status,
    // });
    return respond(res, {
      status: false,
      message: error.message
        ? error.message.replace('Error: ', '')
        : err.statusMessage,
      statusCode: status,
    });
  }
  return next();
});
// export -> expressApp
export default expressApp;
