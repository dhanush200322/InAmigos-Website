import { GoogleGenAI } from "@google/genai";
import fetch from "node-fetch";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
const urls = [
  "https://inamigosfoundation.org.in/public/storage/gallery/1738054440.jpg",
  "https://inamigosfoundation.org.in/public/storage/gallery/1738048982.jpg",
  "https://inamigosfoundation.org.in/public/storage/gallery/1690908498.jpg",
  "https://inamigosfoundation.org.in/public/storage/gallery/1690908483.jpg",
  "https://inamigosfoundation.org.in/public/storage/gallery/1690908403.jpg",
  "https://inamigosfoundation.org.in/public/storage/gallery/1690908391.jpg",
  "https://inamigosfoundation.org.in/public/storage/gallery/1690908380.jpg",
  "https://inamigosfoundation.org.in/public/storage/gallery/1690908369.jpg"
];

async function run() {
  for (const url of urls) {
    try {
      const response = await fetch(url);
      const arrayBuffer = await response.arrayBuffer();
      const base64Image = Buffer.from(arrayBuffer).toString("base64");
      
      const res = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: [
          { role: "user", parts: [
            { text: "Describe this image in one short sentence. Is it a tree plantation? Or children holding certificates/drawings? Or something else?" },
            { inlineData: { data: base64Image, mimeType: "image/jpeg" } }
          ]}
        ]
      });
      console.log(`${url}: ${res.text}`);
    } catch (e) {
      console.log(`Error on ${url}: ${e.message}`);
    }
  }
}
run();
