import { getEmailContent } from './services/s3-service.js';
import { parseEmail } from './utils/parser.js';
import { emailAnalizEt } from './services/bedrock-service.js';

/**
 * Tüm süreci yöneten ana fonksiyon
 * 1. S3'ten dosyayı çeker
 * 2. Parser ile işler
 * 3. Bedrock ile analiz eder
 */
export async function processEmailFlow(bucketName, fileKey) {
    try {
        console.log(`1. S3'ten dosya indiriliyor: ${fileKey}`);
        // s3-service'den ham EML metni (String) gelir
        const rawEmlData = await getEmailContent(bucketName, fileKey);

        console.log("2. EML verisi ayrıştırılıyor...");
        // Ham metin parser'a gönderilir, temiz JSON döner
        const parsedData = await parseEmail(rawEmlData);

        console.log("3. Bedrock ile analiz ediliyor...");
        // Parser'dan gelen temiz metin (parsedData.text) Bedrock'a gönderilir
        const analysisResult = await emailAnalizEt(parsedData.text);

        return analysisResult;

    } catch (error) {
        console.error("Akış sırasında hata oluştu:", error);
        throw error;
    }
}