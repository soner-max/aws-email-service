import { simpleParser } from 'mailparser';

/**
 * Bedrock maliyetini ve kota kullanımını düşürmek için optimize edilmiş parser.
 */
export async function parseEmail(rawEmail) {
    try {
        const parsed = await simpleParser(rawEmail);

        // STRATEJİ: Sadece analiz için kritik olan metni alıyoruz.
        // HTML'i tamamen siliyoruz (Çünkü çok fazla gereksiz token/tag içerir).
        let cleanText = parsed.text || "";

        // Veriyi daha da azaltmak için: İlk 2000 karakter yeterli olabilir.
        // Bir e-postanın ana fikri genelde ilk birkaç paragraftadır.
        const charLimit = 2000; 
        if (cleanText.length > charLimit) {
            cleanText = cleanText.substring(0, charLimit) + "... [Metin Kota İçin Kesildi]";
        }

        return {
            subject: parsed.subject,
            from: parsed.from?.text, 
            date: parsed.date,
            text: cleanText, // Optimize edilmiş ve kısaltılmış metin
            // html: parsed.html,  <-- BU SATIRI SİLDİK: En çok token harcayan yer burasıydı.
            attachmentCount: parsed.attachments.length // Ekleri göndermek yerine sadece sayısını bilmek yeterli olabilir.
        };
    } catch (error) {
        console.error("Mail ayrıştırılırken hata oluştu:", error);
        throw new Error("Parsing failed");
    }
}