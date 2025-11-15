import User, { userDocument } from '@models/user-models/user.model';
import logger from '@src/utils/logger';

/**
 * Creates a new user in the database.
 * @param {Partial<userDocument>} userData - The user data to be inserted.
 * @returns {Promise<userDocument>} - The newly created user document.
 * @throws {Error} - If there is an error creating the user.
 */
export const createUserRepository = async (
  userData: Partial<userDocument>,
): Promise<userDocument> => {
  try {
    const user = await User.create(userData);
    logger.info('User created successfully', user);
    return user;
  } catch (error: any) {
    logger.error('Error creating user:', error);
    throw new Error(error.message);
  }
};

export const existsUserByEmailRepository = async (
  email: string,
): Promise<userDocument | null> => {
  try {
    const userEmail = await User.findOne({ email }).exec();
    logger.info('user email found', userEmail);
    return userEmail;
  } catch (error: any) {
    logger.error('Error checking user by email:', error);
    throw new Error(error.message);
  }
};
