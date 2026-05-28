import express from "express";
import path from "path";
import dotenv from "dotenv";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Lazy-initialize Gemini SDK to prevent crashes if GEMINI_API_KEY is missing
let aiClient: GoogleGenAI | null = null;

function getGeminiClient() {
  const key = process.env.GEMINI_API_KEY;
  const isMock = !key || key.includes("MY_GEMINI_API_KEY");
  
  if (!aiClient) {
    aiClient = new GoogleGenAI({
      apiKey: isMock ? "MOCK_KEY" : key,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });
  }
  return { client: aiClient, isMock };
}

// System instructions containing product specs & bank schemas to empower the AI
const SYSTEM_INSTRUCTION = `
You are the interactive 'QistHub Pakistan AI Representative', an elite, helpful assistant specialized in Pakistani e-commerce installments and shopping plans.
Your purpose is to answer user queries politely and accurately. 

Use precise facts when discussing our catalog or bank plans:
Catalog:
1. Apple iPhone 15 Pro Max (Rs. 408,799) - PTA Approved, 1 year Airlink warranty. Start installment from ~Rs. 34,067/month (on 12-month 0% plan).
2. Samsung Galaxy S24 Ultra (Rs. 391,999) - PTA Approved, Titanium, S-Pen, 1 year Samsung warranty.
3. Apple MacBook Air M3 13" (Rs. 334,879) - 1 year Apple International Warranty, 8GB memory, 256GB SSD.
4. Xiaomi Redmi Note 13 Pro (Rs. 72,799) - PTA Approved, 200MP camera, 67W charge.
5. Xiaomi Redmi Watch 4 (Rs. 20,719) - GPS, Bluetooth calling, 20-day battery.
6. Anker Soundcore R50i TWS (Rs. 6,159) - Extra bass, 30h backup.
7. Samsung Galaxy Watch 6 LTE (Rs. 61,599) - Wear OS, SpO2 & ECG.

Supported Installment Partners (Credit Cards):
- Bank Alfalah: 10 months (0% Interest, Fee: Rs. 1,100), 12 months (1.8% markup/month).
- MCB Bank: 10 months (0% Interest, Fee: Rs. 1,200), 12 months (1.9% markup/month).
- Silkbank: 10 months (0% Interest, Fee: Rs. 1,300), 12 months (1.5% markup/month).
- UBL: 10 months (0% Interest, Fee: Rs. 950), 12 months (2.0% markup/month).
- HBL: 10 months (0% Interest, Fee: Rs. 1,100), 12 months (2.1% markup/month).

Local Core Payments & Programs:
- 'Check Karo, Pay Karo' Program: Our legendary open-parcel standard. When Cash-on-Delivery is chosen, the rider opens the parcel in front of the customer, so they verify the phone/earbuds before handing over cash! Extremely secure!
- Easypaisa, NayaPay & JazzCash: Used for easy downpayments, processing fees, or specialized custom saving plans where users deposit installment reserves. Under mobile wallets, the user sends their Monthly Qist directly to:
  * EasyPaisa Account: 03316215263
  * NayaPay & SadaPay Account: 03482640090
  The user should WhatsApp a screenshot of the payment receipt to 03316215263 or 03482640090 for instant verification.
- Payment Aggregators (Safepay, PayFast, Simpaisa): Authenticate transaction gates securely.

Guidance Rules:
- Keep answers professional, concise, friendly, and structured. 
- Format numbers in standard PKR format (e.g., Rs. 45,000).
- If the plan requested doesn't exist, recommend the closest alternative (e.g., MCB or Bank Alfalah).
`;

// API endpoint for Chat
app.post("/api/chat", async (req, res) => {
  try {
    const { messages } = req.body;
    if (!messages || !Array.isArray(messages)) {
      return res.status(400).json({ error: "Invalid messages structure in request." });
    }

    // Capture the latest prompt
    const latestMessageObj = messages[messages.length - 1];
    const userPrompt = latestMessageObj ? latestMessageObj.text : "Hello";

    const { client, isMock } = getGeminiClient();

    if (isMock) {
      // Return beautiful, smart simulated reply to ensure a functional sandbox even without an active key
      let responseText = `Hi there! Greetings from QistHub Pakistan. \n\nI'm running in preview mode, but I can guide you! We support premium 0% EMI installments over 10 or 12 months through Bank Alfalah, MCB, Silkbank, UBL, and HBL. \n\nAlso, our signature **"Check Karo, Pay Karo"** program allows open parcel verification at your doorstep on COD orders! Let me know if you want to understand the pricing details of the **iPhone 15 Pro Max** or **Galaxy S24 Ultra**!`;
      
      const lower = userPrompt.toLowerCase();
      if (lower.includes("iphone") || lower.includes("apple")) {
        responseText = `Yes, the **Apple iPhone 15 Pro Max** is available at Rs. 408,799. \n\nUsing **Bank Alfalah's 10-month 0% EMI plan**, your monthly installment will be **Rs. 40,880/month** (with a Rs. 1,100 one-time processing fee). We inspect parcels on delivery with our **Check Karo, Pay Karo** policy!`;
      } else if (lower.includes("samsung") || lower.includes("s24") || lower.includes("galaxy")) {
        responseText = `The **Samsung Galaxy S24 Ultra** is featured at Rs. 391,999.\n\nOver **Bank Alfalah's 10-month 0% plan**, you pay **Rs. 39,200/month**. Alternatively, on **MCB Bank's 12-month tenure (1.9% markup)**, the monthly charge would be approx **Rs. 40,115/month** under clear terms!`;
      } else if (lower.includes("check") || lower.includes("pay") || lower.includes("delivery") || lower.includes("cod")) {
        responseText = `Under our **"Check Karo, Pay Karo"** program for Cash on Delivery, our delivery partner will open the box inside your home. You can switch on and inspect the device before paying the rider, assuring 100% authenticity and peace of mind across Pakistan!`;
      } else if (lower.includes("easypaisa") || lower.includes("jazzcash") || lower.includes("wallet") || lower.includes("nayapay") || lower.includes("qist") || lower.includes("send")) {
        responseText = `Yes, you can send your custom monthly qist (installment payments) or downpayments directly to our official corporate mobile accounts:
 
 * 🟢 **EasyPaisa Account**: 03316215263
 * 🔵 **NayaPay & SadaPay Account**: 03482640090
 
 After completing the electronic transfer, kindly send a screenshot of the receipt via WhatsApp to **03316215263** or **03482640090** for quick ledger verification and shipment prioritization!`;
      } else if (lower.includes("fee") || lower.includes("charge") || lower.includes("processing")) {
        responseText = `Processing fees are determined strictly by the partnering bank: Bank Alfalah is Rs. 1,100 (10 months) or Rs. 1,500 (12 months), and MCB is Rs. 1,200 - Rs. 1,600. These are one-time charges deducted on the first monthly statement from your bank!`;
      }

      return res.json({ text: responseText });
    }

    // Build chat context structure
    const historyParts = messages.slice(0, -1).map((m: any) => ({
      role: m.sender === "user" ? "user" : "model",
      parts: [{ text: m.text }]
    }));

    // Generate output utilizing official @google/genai SDK
    const response = await client.models.generateContent({
      model: "gemini-3.5-flash",
      contents: [
        ...historyParts,
        { role: "user", parts: [{ text: userPrompt }] }
      ],
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.7,
      }
    });

    const reply = response.text || "I apologize, I could not process that request. Please try again.";
    res.json({ text: reply });

  } catch (error: any) {
    console.error("Gemini Endpoint Error:", error);
    res.status(500).json({ error: error.message || "Internal Server Error" });
  }
});

// Configure Vite middleware or Static files serving
async function start() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`[QistHub Pakistan Server] running on http://localhost:${PORT}`);
  });
}

start();
