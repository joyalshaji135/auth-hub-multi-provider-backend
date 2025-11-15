import bcrypt from 'bcrypt';
import User, { userDocument } from '@models/user-models/user.model';
import logger from '@utils/logger';

/**
 * Ensures a default admin user exists in the database.
 * If one doesn’t exist, it creates it with environment credentials.
 *
 * @returns The existing or newly created default admin user document.
 */
export const defaultAdminServices = async (): Promise<userDocument> => {
  try {
    logger.info('🛠️ [DefaultAdmin] Initializing default admin creation...');

    // 🌱 Environment variables
    const defaultEmail = process.env.DEFAULT_ADMIN_EMAIL;
    const defaultPassword = process.env.DEFAULT_ADMIN_PASSWORD;

    if (!defaultEmail || !defaultPassword) {
      logger.error(
        '🚨 Missing environment variables: DEFAULT_ADMIN_EMAIL or DEFAULT_ADMIN_PASSWORD',
      );
      throw new Error(
        'DEFAULT_ADMIN_EMAIL or DEFAULT_ADMIN_PASSWORD is not set',
      );
    }

    // 🔎 Check for existing admin
    const existingAdmin = await User.findOne({ email: defaultEmail });
    if (existingAdmin) {
      logger.info('✅ [DefaultAdmin] Admin already exists, skipping creation.');
      return existingAdmin;
    }

    // 🔒 Hash the password securely
    logger.info('🔒 [DefaultAdmin] Hashing password...');
    const hashedPassword = await bcrypt.hash(defaultPassword, 10);

    // 📝 Create the admin user
    logger.info('📝 [DefaultAdmin] Creating default admin user...');
    const defaultAdmin = await User.create({
      email: defaultEmail,
      password: hashedPassword,
      name: 'Default Admin',
      role: 'admin',
    });

    logger.info('🎉 [DefaultAdmin] Default admin created successfully:', {
      id: defaultAdmin._id,
      email: defaultAdmin.email,
    });

    return defaultAdmin;
  } catch (error: any) {
    logger.error('❌ [DefaultAdmin] Error creating default admin:', error);
    throw new Error(error.message ?? 'Error creating default admin');
  }
};
