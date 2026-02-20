import { processEmailFlow } from './src/main.js';

// Test etmek istediğiniz S3 Bucket adı ve dosya yolu
// NOT: Bu dosyanın S3'te gerçekten var olduğundan emin olun.
const BUCKET_NAME = "soner-first-bucket"; 
const FILE_KEY = "test-email.eml"; // Buraya S3'teki dosyanızın tam adını yazın (örn: fatura.eml)

console.log("🚀 Uygulama başlatılıyor...");

processEmailFlow(BUCKET_NAME, FILE_KEY)
    .then(result => {
        console.log("\n✅ ANALİZ TAMAMLANDI:\n");
        console.log(result);
    })
    .catch(err => {
        console.error("\n❌ HATA OLUŞTU:");
        console.error(err);
    });