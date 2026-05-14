import { S3Client, PutObjectCommand } from '@aws-sdk/client-s3';
import { getSignedUrl } from '@aws-sdk/s3-request-presigner';
import { env } from '../config/env';

const s3Client = new S3Client({ region: env.AWS_REGION });

export const S3Service = {
  async generatePresignedUrl(key: string): Promise<string> {
    const command = new PutObjectCommand({
      Bucket: env.S3_BUCKET_NAME,
      Key: key,
      ContentType: 'image/*',
    });

    return getSignedUrl(s3Client, command, { expiresIn: 300 });
  },
};
