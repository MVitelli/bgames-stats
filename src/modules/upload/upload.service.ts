import {
  GetObjectCommand,
  PutObjectCommand,
  S3Client,
} from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";

interface UploadConfig {
  endpoint: string;
  accessKeyId: string;
  secretAccessKey: string;
  bucketName: string;
  region?: string;
}

class UploadService {
  private client: S3Client;
  private bucketName: string;

  constructor(config: UploadConfig) {
    this.bucketName = config.bucketName;
    this.client = new S3Client({
      region: config.region || "auto",
      endpoint: config.endpoint,
      credentials: {
        accessKeyId: config.accessKeyId,
        secretAccessKey: config.secretAccessKey,
      },
      forcePathStyle: true,
    });
  }

  async upload(key: string, file: Buffer | Uint8Array | Blob) {
    const command = new PutObjectCommand({
      Bucket: this.bucketName,
      Key: key,
      Body: file,
    });

    await this.client.send(command);
    return { key, bucket: this.bucketName };
  }

  async getSignedUrl(key: string, expiresIn = 3600) {
    const command = new GetObjectCommand({
      Bucket: this.bucketName,
      Key: key,
    });

    return getSignedUrl(this.client, command, { expiresIn });
  }

  async getPresignedUploadUrl(key: string, expiresIn = 3600) {
    const command = new PutObjectCommand({
      Bucket: this.bucketName,
      Key: key,
    });

    return getSignedUrl(this.client, command, { expiresIn });
  }
}

function createUploadService(): UploadService {
  const isProduction = process.env.NODE_ENV === "production";

  const config: UploadConfig = {
    endpoint: process.env.R2_ENDPOINT || "http://localhost:4566",
    accessKeyId: process.env.R2_ACCESS_KEY_ID || "test",
    secretAccessKey: process.env.R2_SECRET_ACCESS_KEY || "test",
    bucketName: process.env.R2_BUCKET_NAME || "local-bucket",
    region: isProduction ? "auto" : "us-east-1",
  };

  return new UploadService(config);
}

export const uploadService = createUploadService();
