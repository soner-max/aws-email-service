import { InvokeModelCommand } from "@aws-sdk/client-bedrock-runtime";
import { bedrockClient } from "../config/aws-config.js";

export const emailAnalizEt = async (mailMetni) => {
  // 1. Model ID: Dokümantasyondaki Claude 3 Haiku kimliği
  const modelId = "anthropic.claude-3-haiku-20240307-v1:0";

  // 2. Mesaj Yapısı (Dokümantasyondaki "Messages API" burasıdır)
  const payload = {
    anthropic_version: "bedrock-2023-05-31", // Sabit versiyon
    max_tokens: 1000, 
    temperature: 0.5, // 0-1 arası: 0.5 tutarlı ve yaratıcı dengesidir
    system: "Sen bir e-posta asistanısın. Maili özetle, önemli kişileri ve tarihleri çıkar.", // Sistem rolü
    messages: [
      {
        role: "user",
        content: [
          {
            type: "text",
            text: `Aşağıdaki e-postayı analiz et:\n\n${mailMetni}`
          }
        ]
      }
    ]
  };

  try {
    // 3. Komutun Hazırlanması
    // 'body' kısmı senin gönderdiğin o JSON tarifidir.
    const command = new InvokeModelCommand({
      modelId,
      contentType: "application/json",
      accept: "application/json",
      body: JSON.stringify(payload),
    });

    // 4. AWS'ye Gönderim (VS Code -> AWS Bedrock)
    const response = await bedrockClient.send(command);

    // 5. Yanıtın Çözümlenmesi
    // AWS bize 'Uint8Array' (binary) döner, bunu metne çevirmeliyiz.
    const responseBody = JSON.parse(new TextDecoder().decode(response.body));
    
    // Claude Messages API yapısında yanıt 'content' dizisindedir.
    return responseBody.content[0].text;

  } catch (error) {
    console.error("Bedrock Hatası:", error);
    throw error;
  }
};