import User, { userDocument } from '@models/user-models/user.model';
import logger from '@src/utils/logger';
/**
 * Finds a user by email.
 * @param {string} email - The email address of the user.
 * @returns {Promise<userDocument | null>} - The user document if found, else null.
 * @throws {Error} - If there is an error finding the user.
 */
export const findByEmail = async (
  email: string,
): Promise<userDocument | null> => {
  try {
    const userEmail = await User.findOne({ email });
    logger.info('user email found', userEmail);
    return userEmail;
  } catch (error: any) {
    logger.error('Error finding user by email:', error);
    throw new Error(error.message);
  }
};

/**
 * Finds a user by role.
 * @param {string} role - The role of the user.
 * @returns {Promise<userDocument | null>} - The user document if found, else null.
 * @throws {Error} - If there is an error finding the user.
 */
export const RoleByUser = async (
  role: string,
): Promise<userDocument | null> => {
  try {
    const userRole = await User.findOne({ role });
    logger.info('user role found', userRole);
    return userRole;
  } catch (error: any) {
    logger.error('Error finding user by role:', error);
    throw new Error(error.message);
  }
};
