import bcrypt from 'bcrypt';
import Portal from '@src/models/portal-models/portal.model';
import User from '@src/models/user-models/user.model';
import logger from '@utils/logger';
import { Status, PortalEnvironment } from '@src/constants/development.enum';

/**
 * Initializes portal connection by seeding the database with default portals.
 * @returns {Promise<any>} - The promise resolves to the created portal documents if successful, else an error is thrown.
 * @throws {Error} - If there is an error seeding portals.
 */
export const portalConnectionServices = async (): Promise<any> => {
  try {
    logger.info('🛠️ [PortalConnection] Initializing portal connection...');

    // Fetch Admin
    const admin = await User.findOne({ role: 'admin' });
    if (!admin) {
      logger.error('🚨 Admin not found');
      throw new Error('Admin not found');
    }

    if (!admin?._id) {
      logger.error('🚨 Admin not found');
      throw new Error('Admin not found');
    }

    const portalData = [
      {
        portalName: 'Developer Portal',
        portalEnvironment: PortalEnvironment.Development,
        portalNumber: 5000,
        portalPassword: 'devPass123',
        portalStatus: Status.Active,
        xApiKey: 'devXApiKey',
        xAppVersion: '1.0.0',
        xAppDeviceType: 'desktop',
        jwtToken: 'devJwtToken',
      },
      {
        portalName: 'QA Portal',
        portalEnvironment: PortalEnvironment.QA,
        portalNumber: 5001,
        portalPassword: 'qaSecure456',
        portalStatus: Status.Active,
        xApiKey: 'qaXApiKey',
        xAppVersion: '1.0.0',
        xAppDeviceType: 'mobile',
        jwtToken: 'qaJwtToken',
      },
      {
        portalName: 'Staging Portal',
        portalEnvironment: PortalEnvironment.Staging,
        portalNumber: 5002,
        portalPassword: 'stageSecret789',
        portalStatus: Status.Active,
        xApiKey: 'stageXApiKey',
        xAppVersion: '1.0.0',
        xAppDeviceType: 'tablet',
        jwtToken: 'stageJwtToken',
      },
      {
        portalName: 'Production Portal',
        portalEnvironment: PortalEnvironment.Production,
        portalNumber: 5003,
        portalPassword: 'prodSuperStrong!',
        portalStatus: Status.Active,
        xApiKey: 'prodXApiKey',
        xAppVersion: '1.0.0',
        xAppDeviceType: 'desktop',
        jwtToken: 'prodJwtToken',
      },
      {
        portalName: 'Sandbox Portal',
        portalEnvironment: 'sandbox',
        portalNumber: 5004,
        portalPassword: 'sandbox123',
        portalStatus: Status.Active,
        xApiKey: 'sandboxXApiKey',
        xAppVersion: '1.0.0',
        xAppDeviceType: 'mobile',
        jwtToken: 'sandboxJwtToken',
      },
      {
        portalName: 'Integration Portal',
        portalEnvironment: PortalEnvironment.Integration,
        portalNumber: 5005,
        portalPassword: 'integr@t3Me',
        portalStatus: Status.Active,
        xApiKey: 'integrationXApiKey',
        xAppVersion: '1.0.0',
        xAppDeviceType: 'tablet',
        jwtToken: 'integrationJwtToken',
      },
      {
        portalName: 'Performance Portal',
        portalEnvironment: PortalEnvironment.Performance,
        portalNumber: 5006,
        portalPassword: 'perfLoadTest',
        portalStatus: Status.Active,
        xApiKey: 'performanceXApiKey',
        xAppVersion: '1.0.0',
        xAppDeviceType: 'desktop',
        jwtToken: 'performanceJwtToken',
      },
      {
        portalName: 'Demo Portal',
        portalEnvironment: PortalEnvironment.Demo,
        portalNumber: 5007,
        portalPassword: 'dem0Pass!',
        portalStatus: Status.Active,
        xApiKey: 'demoXApiKey',
        xAppVersion: '1.0.0',
        xAppDeviceType: 'mobile',
        jwtToken: 'demoJwtToken',
      },
      {
        portalName: 'Test Portal',
        portalEnvironment: PortalEnvironment.Test,
        portalNumber: 5008,
        portalPassword: 'testKey987',
        portalStatus: Status.Active,
        xApiKey: 'testXApiKey',
        xAppVersion: '1.0.0',
        xAppDeviceType: 'tablet',
        jwtToken: 'testJwtToken',
      },
    ];
    // 🔐 Hash passwords before saving
    const hashedPortalData = await Promise.all(
      portalData.map(async (portal) => ({
        ...portal,
        portalPassword: await bcrypt.hash(portal.portalPassword, 10),
        xApiKey: await bcrypt.hash(portal.xApiKey, 10),
        jwtToken: await bcrypt.hash(portal.jwtToken, 10),
        createdBy: admin._id,
      })),
    );

    // Create Portals
    const createdPortals = await Portal.insertMany(hashedPortalData);
    logger.info('✅ [PortalConnection] Portals created successfully');

    return createdPortals;
  } catch (error: any) {
    if (error.code === 11000) {
      logger.info(
        '✅ [PortalConnection] Some portals already exist, skipping duplicates.',
      );
    } else {
      logger.error(`Error seeding portals: ${error.message}`);
    }
  }
};

// Portal Checking

/**
 * Checks if a portal with the given environment variables exists.
 * If not, it throws an error.
 * If it does, it returns the portal document.
 *
 * @returns {Promise<any>} The promise resolves to the portal document if it exists.
 * @throws {Error} If the portal does not exist.
 */
export const checkPortalServices = async (): Promise<any> => {
  try {
    const portNumber = process.env.PORT;
    const portName = process.env.APP_NAME;
    const portPassword = process.env.PORTAL_PASSWORD;
    const portStatus = process.env.PORTAL_STATUS;
    const xApiKey = process.env.X_API_KEY;
    const xAppVersion = process.env.X_APP_VERSION;
    const jwtToken = process.env.JWT_SECRET;

    if (
      !portNumber ||
      !portName ||
      !portPassword ||
      !portStatus ||
      !xApiKey ||
      !xAppVersion ||
      !jwtToken
    ) {
      logger.error(
        '🚨 Missing environment variables: PORT, APP_NAME, PORTAL_PASSWORD, PORTAL_STATUS, X_API_KEY, X_APP_VERSION, or JWT_SECRET',
      );
      throw new Error(
        'Missing required environment variables for portal connection',
      );
    }

    // 🔎 Check for Portal Number
    const exactPortalNumber = await Portal.findOne({
      portalNumber: portNumber,
    });
    if (!exactPortalNumber) {
      logger.error('🚨 Portal Number not found');
      throw new Error('Portal Number not found');
    }
    logger.info('✅ [PortalConnection] Portal Number Connected Successfully.');

    // 🔎 Check for Portal Name
    const exactPortalName = await Portal.findOne({ portalName: portName });
    if (!exactPortalName) {
      logger.error('🚨 Portal Name not found');
      throw new Error('Portal Name not found');
    }
    logger.info('✅ [PortalConnection] Portal Name Connected Successfully.');

    // 🔎 Check for Portal Status
    const exactPortalStatus = await Portal.findOne({
      portalStatus: portStatus,
    });
    if (!exactPortalStatus) {
      logger.error('🚨 Portal Status not found');
      throw new Error('Portal Status not found');
    }
    logger.info('✅ [PortalConnection] Portal Status Connected Successfully.');

    // Find the portal with all criteria
    const portVerification = await Portal.findOne({
      portalNumber: portNumber,
      portalName: portName,
      portalStatus: portStatus,
    });

    if (!portVerification) {
      logger.error('🚨 Portal not found with matching criteria');
      throw new Error('Portal not found');
    }

    let isValid = false;

    // 🔎 Check for Portal Password
    if (
      portVerification.portalPassword &&
      (await bcrypt.compare(portPassword, portVerification.portalPassword))
    ) {
      logger.info(
        '✅ [PortalConnection] Portal Password Connected Successfully.',
      );
      isValid = true;
    }
    // 🔎 Check for xApiKey - Compare plain text with plain text or hashed with hashed
    if (portVerification.xApiKey) {
      // If xApiKey is stored as plain text
      if (portVerification.xApiKey === xApiKey) {
        logger.info('✅ [PortalConnection] xApiKey Connected Successfully.');
        isValid = true;
      }
      // If xApiKey is stored as hash
      else if (await bcrypt.compare(xApiKey, portVerification.xApiKey)) {
        logger.info('✅ [PortalConnection] xApiKey Connected Successfully.');
        isValid = true;
      }
    }
    // Check for xAppVersion
    if (portVerification.xAppVersion) {
      // If xAppVersion is stored as plain text
      if (portVerification.xAppVersion === xAppVersion) {
        logger.info(
          '✅ [PortalConnection] xAppVersion Connected Successfully.',
        );
        isValid = true;
      }
      // If xAppVersion is stored as hash
      if (await bcrypt.compare(xAppVersion, portVerification.xAppVersion)) {
        logger.info(
          '✅ [PortalConnection] xAppVersion Connected Successfully.',
        );
        isValid = true;
      }
    }
    // Check for jwtToken
    if (portVerification.jwtToken) {
      // If jwtToken is stored as plain text
      if (portVerification.jwtToken === jwtToken) {
        logger.info('✅ [PortalConnection] jwtToken Connected Successfully.');
        isValid = true;
      }
      // If jwtToken is stored as hash
      else if (await bcrypt.compare(jwtToken, portVerification.jwtToken)) {
        logger.info('✅ [PortalConnection] jwtToken Connected Successfully.');
        isValid = true;
      }
    }

    if (isValid) {
      return portVerification;
    } else {
      logger.error('🚨 No valid authentication method found');
      throw new Error('Authentication failed - no valid credentials found');
    }
  } catch (error: any) {
    if (error.code === 11000) {
      logger.info(
        '✅ [PortalConnection] Some portals already exist, skipping duplicates.',
      );
    } else {
      logger.error(`Error checking portals: ${error.message}`);
      throw error; // Re-throw to maintain error propagation
    }
  }
  return null;
};

/**
 * Resets all models by deleting all documents in the User and Portal collections.
 * @example
 * await resetAllModels();
 */
export const resetAllModels = async () => {
  try {
    await User.deleteMany({});
    await Portal.deleteMany({});
    logger.info('✅ [PortalConnection] All models reset successfully');
  } catch (error: any) {
    logger.error(`Error resetting models: ${error.message}`);
  }
};
