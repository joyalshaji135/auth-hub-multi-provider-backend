const chalk = require('chalk');

const figlet = require('figlet');

// import -> http
import http from 'http';

// import database connection
import { connectDB } from '@src/config/db';

// import app.config.ts
import expressApp from './app.config';

// import default admin services
import { defaultAdminServices } from '@src/development-services/app-settings-services';
import {
  checkPortalServices,
  portalConnectionServices,
  // Rest Feature -> Developer Check
  resetAllModels,
} from '@src/development-services/portal-connection-services';

import config from '@config/config';

// app => createServer(arg) => appConfig
const app: any = http.createServer(expressApp);

const startApp = async (): Promise<void> => {
  try {
    // 🖥️ Nice Banner
    console.log(
      chalk.cyan(
        figlet.textSync('Server Running ....', { horizontalLayout: 'full' }),
      ),
    );

    // 🌐 Server URL
    const port = config.PORT || 3000;
    console.log(
      `🖥️🔗📡 ${chalk.green('Server running on:')} ${chalk.blue(`http://localhost:${port}`)}`,
    );

    // 🔗 Connect Database
    console.log(chalk.yellow('🔄 Connecting to database...'));
    await connectDB();
    console.log(chalk.green('✅ Database connection successfully'));

    // 👤 Create Default Admin
    console.log(chalk.yellow('👤 Checking/creating default admin...'));
    await defaultAdminServices();
    console.log(chalk.green('✅ Default admin ready'));

    // 🚀 Portal Seeding
    console.log(chalk.yellow('🚀 Seeding portal data...'));
    await portalConnectionServices();
    console.log(chalk.green('✅ Portal data seeded successfully'));

    // 🚀 Check Portal
    console.log(chalk.yellow('🚀 Checking portal...'));
    await checkPortalServices();
    console.log(chalk.green('✅ Portal ready'));

    // // 🚀 Reset All Models
    // console.log(chalk.yellow('🚀 Resetting all models...'));
    // await resetAllModels();
    // console.log(chalk.green('✅ All models reset successfully'));

    console.log(chalk.bgGreen.black('🚀 All systems go!'));
  } catch (error: any) {
    console.error(chalk.red('❌ Error starting application:'), error.message);
    process.exit(1); // exit if critical
  }
};

startApp();

export default app;
