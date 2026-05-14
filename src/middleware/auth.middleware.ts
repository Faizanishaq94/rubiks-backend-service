import { Request, Response, NextFunction } from 'express';
import { CognitoJwtVerifier } from 'aws-jwt-verify';
import { env } from '../config/env';
import { AppError } from '../utils/AppError';
import { UserRepository } from '../repositories/user.repository';

const verifier = CognitoJwtVerifier.create({
  userPoolId: env.COGNITO_USER_POOL_ID,
  tokenUse: 'access',
  clientId: env.COGNITO_CLIENT_ID,
});

export async function requireAuth(req: Request, res: Response, next: NextFunction) {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader?.startsWith('Bearer ')) {
      throw new AppError(401, 'Missing or malformed authorization header');
    }

    const token = authHeader.split(' ')[1];
    const payload = await verifier.verify(token);

    req.user = { userId: await UserRepository.getUserIdByCognitoId(payload.sub) };
    next();
  } 
  catch (err) {
    if (err instanceof AppError) {
      return next(err);
    }
    next(new AppError(401, 'Invalid or expired token'));
  }
}
