const path = require('path');
require('dotenv').config({ path: path.resolve(__dirname, '.env') });
const { GoogleGenerativeAI } = require("@google/generative-ai");

async function testModel() {
    try {
        const apiKey = process.env.GEMINI_API_KEY;
        const genAI = new GoogleGenerativeAI(apiKey);
        const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

        console.log("Testing gemini-2.5-flash...");
        const result = await model.generateContent("hi");
        console.log("Response:", result.response.text());
        console.log("SUCCESS!");
    } catch (error) {
        console.error("FAILED:", error.message);
    }
}

testModel();
