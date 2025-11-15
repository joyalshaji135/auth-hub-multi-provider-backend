const logger = require('response-standardizes').createAppLogger();
import { userDto } from '@dto/user-dto/user.dto';
import * as userRepositories from '@repositories/user-repositories/user.repositories';
import UserLog from '@src/models/lookup-models/log.model';
import { userDocument } from '@src/models/user-models/user.model';

/**
 * Creates a new user in the database.
 * @param {userDto} userData - The user data to be inserted.
 * @returns {Promise<userDocument>} - The newly created user document.
 * @throws {Error} - If there is an error creating the user.
 */
export const createUserServices = async (
  userData: userDto,
): Promise<userDocument> => {
  try {
    // Email Check Already Exists
    const existingUser = await userRepositories.existsUserByEmailRepository(
      userData.email,
    );
    if (existingUser) {
      throw new Error('Email already in use');
    }

    const user = await userRepositories.createUserRepository(userData);
    logger.info('User created successfully', user);
    if (!user) {
      throw new Error('User not created');
    }

    // Save Log
    const log = new UserLog({
      userId: user._id,
      module: 'User',
      action: 'CREATE',
      actionId: user._id,
      description: 'User created successfully',
    });
    await log.save();

    return user;
  } catch (error: any) {
    logger.error('Error creating user:', error);
    throw new Error(error.message);
  }
};
