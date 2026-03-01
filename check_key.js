const path = require('path');
require('dotenv').config({ path: path.resolve(__dirname, '.env') });
const { GoogleGenerativeAI } = require("@google/generative-ai");

async function diagnoseKey() {
    const apiKey = process.env.GEMINI_API_KEY;
    const genAI = new GoogleGenerativeAI(apiKey);

    console.log("--- DIagnostic Start ---");
    try {
        const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });
        const result = await model.generateContent("test");
        console.log("SUCCESS: Key is working and has quota.");
    } catch (error) {
        console.log("STATUS: Key response received.");
        console.log("STDOUT_ERROR_CODE:", error.status); // might be undefined in some versions
        console.log("FULL_ERROR_MESSAGE:", error.message);

        if (error.message.includes("429")) {
            console.log("CONCLUSION: KEY_VALID_BUT_QUOTA_EXHAUSTED (Rate Limit / 0 Quota)");
        } else if (error.message.includes("403")) {
            console.log("CONCLUSION: PERSMISSION_DENIED (API not enabled or project restricted)");
        } else if (error.message.includes("401")) {
            console.log("CONCLUSION: INVALID_KEY (Unauthorized)");
        } else if (error.message.includes("404")) {
            console.log("CONCLUSION: MODEL_NOT_FOUND");
        }
    }
    console.log("--- Diagnostic End ---");
}

diagnoseKey();
