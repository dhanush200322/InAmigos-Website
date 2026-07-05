import { GoogleGenAI } from "@google/genai";
import fetch from "node-fetch";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
const urls = [
  "https://inamigosfoundation.org.in/public/storage/gallery/1743051382.jpg",
  "https://inamigosfoundation.org.in/public/storage/gallery/1738238698.jpg",
  "https://inamigosfoundation.org.in/public/storage/gallery/1738054473.jpg",
  "https://inamigosfoundation.org.in/public/storage/gallery/1738054458.jpg",
  "https://inamigosfoundation.org.in/public/storage/gallery/1738054440.jpg",
  "https://inamigosfoundation.org.in/public/storage/gallery/1738048982.jpg",
  "https://inamigosfoundation.org.in/public/storage/gallery/1690908498.jpg",
  "https://inamigosfoundation.org.in/public/storage/gallery/1690908483.jpg",
  "https://inamigosfoundation.org.in/public/storage/gallery/1690908403.jpg",
  "https://inamigosfoundation.org.in/public/storage/gallery/1690908391.jpg",
  "https://inamigosfoundation.org.in/public/storage/gallery/1690908380.jpg",
  "https://inamigosfoundation.org.in/public/storage/gallery/1690908369.jpg"
];

const sleep = ms => new Promise(r => setTimeout(r, ms));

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
            { text: "Answer in one word: PLANTATION if this image shows a tree plantation, CERTIFICATE if it shows children holding certificates, or NO if neither." },
            { inlineData: { data: base64Image, mimeType: "image/jpeg" } }
          ]}
        ]
      });
      console.log(`${url}: ${res.text.trim()}`);
      
      if (res.text.includes("PLANTATION") || res.text.includes("CERTIFICATE")) {
        console.log(`FOUND: ${url} - ${res.text.trim()}`);
      }
      
      await sleep(15000); // 15 seconds to respect rate limit
    } catch (e) {
      console.log(`Error on ${url}: ${e.message}`);
      await sleep(15000);
    }
  }
}
run();
