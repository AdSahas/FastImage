import "dotenv/config";
import OpenAI from "openai";
import fs from "fs";

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function generateImage(prompt) {
  const result = await client.images.generate({
    model: "gpt-image-1",
    prompt,
    size: "1024x1024",
  });

  const imageBase64 = result.data[0].b64_json;

  const fileName = `outputs/gen_${Date.now()}.png`;

  fs.writeFileSync(fileName, Buffer.from(imageBase64, "base64"));

  return fileName;
}

export async function editImage(imagePath, prompt) {
  const imageBuffer = fs.readFileSync(imagePath);

  const file = new File([imageBuffer], "image.png", {
    type: "image/png",
  });

  const result = await client.images.edit({
    model: "gpt-image-1",
    image: file,
    prompt,
    size: "1024x1024",
  });

  const imageBase64 = result.data[0].b64_json;

  const fileName = `outputs/edit_${Date.now()}.png`;

  fs.writeFileSync(fileName, Buffer.from(imageBase64, "base64"));

  return fileName;
}
