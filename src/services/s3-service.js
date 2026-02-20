import { GetObjectCommand } from '@aws-sdk/client-s3';
import { s3Client } from "../config/aws-config.js";

export const getEmailContent = async (bucket, key) => {
    try {
        const params = { Bucket: bucket, Key: key };
        const res = await s3Client.send(new GetObjectCommand(params));
        return await res.Body.transformToString();
    } catch (error) {
        console.error("S3'ten veri çekilirken hata oluştu:", error);
        throw error;
    }
};
