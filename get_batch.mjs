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

async function run() {
  const parts = [];
  parts.push({ text: "Tell me which index (0 to 11) is the picture of a tree plantation, and which index is children holding certificates. Here are the 12 images in order:" });
  
  for (let i = 0; i < urls.length; i++) {
    const url = urls[i];
    const response = await fetch(url);
    const arrayBuffer = await response.arrayBuffer();
    const base64Image = Buffer.from(arrayBuffer).toString("base64");
    parts.push({ text: `Image ${i}:` });
    parts.push({ inlineData: { data: base64Image, mimeType: "image/jpeg" } });
  }

  try {
    const res = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: [{ role: "user", parts }]
    });
    console.log(res.text);
    
    // just to map indices back to URLs
    console.log(urls);
  } catch (e) {
    console.log(`Error: ${e.message}`);
  }
}
run();
