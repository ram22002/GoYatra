const axios = require("axios");
const { GoogleGenerativeAI } = require("@google/generative-ai");

const geminiApiKey = (process.env.GOOGLE_GEMINI_AI_API_KEY || process.env.GOOGLE_API_KEY || "").trim();
const genAI = geminiApiKey ? new GoogleGenerativeAI(geminiApiKey) : null;

// Use the correct model
const GEMINI_MODEL = "gemini-1.5-flash";


/**
 * Chat with Gemini as GoYatra's travel support assistant
 * @param {string} message - The user's query
 * @returns {Promise<string>} - The chatbot's response
 */
function localSupportFallback(message) {
  const q = message.toLowerCase();
  if (q.includes("flight")) {
    return "Flight booking is currently under development, so it's not available yet. You can plan full itineraries and browse hotel options in GoYatra!";
  }
  if (q.includes("password") || q.includes("reset")) {
    return "To reset your password, please contact our support team at support@goyatra.com or use your account menu.";
  }
  if (q.includes("refund") || q.includes("cancel") || q.includes("payment")) {
    return "Refunds typically take 5–7 business days to process depending on your payment provider. You can manage bookings in your profile section.";
  }
  if (q.includes("weather")) {
    return "Live weather details are shown directly inside your generated Itinerary page!";
  }
  if (q.includes("hotel") || q.includes("trip") || q.includes("plan")) {
    return "Head to Travel Preferences to generate a custom day-by-day itinerary with hotel options for your destination.";
  }
  return "I'm your GoYatra travel support assistant! Feel free to ask about trip planning, hotels, weather, payments, or cancellations.";
}

async function chatWithGemini(message) {
  try {
    if (!message || typeof message !== "string" || !message.trim()) {
      throw new Error("Invalid input message. It must be a non-empty string.");
    }

    // System instructions with custom GoYatra details
    const prompt = [
      {
        role: "user",
        parts: [
          {
            text: `
You are "GoYatra Assistant", a helpful and friendly **customer support AI agent** for our travel website **GoYatra**.

Your job is to assist users with:
- Booking issues (flights, hotels, packages)
- Payment problems or refunds
- Account and profile support
- Cancellation or rescheduling
- General travel help related to our services

✅ Here's what you should **know about GoYatra**:
- Flight booking is currently **under development**, so kindly inform users that it's not available yet.
- Hotel and package bookings are available.
- Weather details are included in the **Itinerary** section. If users ask about weather, guide them to check their itinerary.
- To **reset passwords**, users must contact the developer via **support@goyatra.com**.
- Refunds may take **5–7 business days** to process depending on the payment provider.
- Users can view and manage bookings in their **profile section**.

❗ If a user asks something unrelated to travel or customer support (e.g., jokes, astrology, programming help, etc.), reply:
**"I'm your travel support assistant! Feel free to ask me anything related to bookings, payments, cancellations, or travel help."**

Always be polite, clear, and empathetic. Sound human and supportive in your tone.

Now respond to the user’s query:
"${message}"
          `.trim(),
          },
        ],
      },
    ];

    let responseText;
    if (!geminiApiKey) {
      return localSupportFallback(message);
    }
    if (geminiApiKey.startsWith("AQ.")) {
      const url = `https://aiplatform.googleapis.com/v1/publishers/google/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(geminiApiKey)}`;
      const { data } = await axios.post(url, { contents: prompt });
      responseText = data?.candidates?.[0]?.content?.parts?.[0]?.text;
    } else {
      const model = genAI.getGenerativeModel({ model: GEMINI_MODEL });
      const result = await model.generateContent({ contents: prompt });
      responseText = result.response.candidates?.[0]?.content?.parts?.[0]?.text;
    }

    return responseText || localSupportFallback(message);
  } catch (error) {
    console.warn("Gemini chat unavailable, using local fallback:", error.message || error);
    return localSupportFallback(message);
  }
}

module.exports = chatWithGemini;
