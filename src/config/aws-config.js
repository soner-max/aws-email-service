import { S3Client } from "@aws-sdk/client-s3";
import { BedrockRuntimeClient } from "@aws-sdk/client-bedrock-runtime";
import 'dotenv/config';

// 1. S3 için Stockholm bölgesini kullanıyoruz
export const s3Client = new S3Client({ 
    region: "eu-north-1" 
});

// 2. Bedrock için Virginia bölgesini kullanıyoruz (Model orada aktif olduğu için)
export const bedrockClient = new BedrockRuntimeClient({ 
    region: "us-east-1" 
});