import prisma from '../db/prisma';
import { AppError } from '../utils/AppError'

export const UserRepository = {

  async getUserIdByCognitoId(cognitoId: string) {
    const user = await prisma.user.findUnique({ where: { cognitoId } })
    if (!user) {
      throw new AppError(401, 'Requested user information does not exist');
    }
    return user.userId;
  },
};
