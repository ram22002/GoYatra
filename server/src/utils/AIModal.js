const axios = require("axios");
const { GoogleGenerativeAI } = require("@google/generative-ai");

const apiKey = (process.env.GOOGLE_GEMINI_AI_API_KEY || process.env.GOOGLE_API_KEY || "").trim();
const genAI = new GoogleGenerativeAI(apiKey);

const model = genAI.getGenerativeModel({
  model: "gemini-2.5-flash",
});

const generationConfig = {
  temperature: 1,
  topP: 0.95,
  topK: 40,
  maxOutputTokens: 8192,
  responseMimeType: "application/json",
};

const baseHistory = [
  {
    role: "user",
    parts: [
      {
        text: "Generate Travel Plan for Location: Las Vegas, for 3 Days for Couple with a Cheap budget ,Give me a Hotels options list with HotelName, Hotel address, Price, hotel image url, geo coordinates, rating, descriptions and suggest itinerary with placeName, Place Details, Place Image Url, Geo Coordinates, ticket Pricing, rating, Time travel each of the location for 3 days with each day plan with best time to visit in JSON format.",
      },
    ],
  },
  {
    role: "model",
    parts: [
      {
        text: '{\n  "tripDetails": {\n    "location": "Las Vegas",\n    "duration": "3 Days",\n    "travelers": "Couple",\n    "budget": "Cheap"\n  },\n  "hotelOptions": [\n    {\n      "hotelName": "Circus Circus Hotel & Casino",\n      "hotelAddress": "2880 S Las Vegas Blvd, Las Vegas, NV 89109",\n      "price": "$40 - $80 per night",\n      "hotelImageUrl": "https://example.com/circuscircus.jpg",\n      "geoCoordinates": {\n        "latitude": 36.1348,\n        "longitude": -115.1641\n      },\n      "rating": 3.5,\n      "description": "A budget-friendly option on the Strip with its own theme park and free circus acts. Older but offers good value."\n    },\n    {\n      "hotelName": "Excalibur Hotel & Casino",\n      "hotelAddress": "3850 S Las Vegas Blvd, Las Vegas, NV 89109",\n      "price": "$50 - $90 per night",\n      "hotelImageUrl": "https://example.com/excalibur.jpg",\n      "geoCoordinates": {\n        "latitude": 36.0974,\n        "longitude": -115.1742\n      },\n      "rating": 3.8,\n      "description": "A castle-themed hotel on the south end of the Strip offering basic rooms, several dining options, and a pool area."\n    }\n  ],\n  "itinerary": {\n    "day1": {\n      "theme": "Exploring the Strip (South)",\n      "bestTimeToVisit": "Afternoon & Evening",\n      "plan": [\n        {\n          "placeName": "Welcome to Fabulous Las Vegas Sign",\n          "placeDetails": "Iconic sign at the south end of the Strip, perfect for a classic photo opportunity.",\n          "placeImageUrl": "https://example.com/welcomesign.jpg",\n          "geoCoordinates": {\n            "latitude": 36.0827,\n            "longitude": -115.1726\n          },\n          "ticketPricing": "Free",\n          "rating": 4.6,\n          "timeTravel": "10 mins drive from hotels"\n        }\n      ]\n    }\n  }\n}',
      },
    ],
  },
];

const sdkChatSession = model.startChat({
  generationConfig,
  history: baseHistory,
});

function buildFallbackTripPlan(promptText) {
  const locMatch = promptText.match(/Location:\s*([^,]+(?:,\s*[^,]+)*?)\s*,\s*for\s+(\d+)\s+Days\s+for\s+([^\s]+)\s+with\s+a\s+([^\s]+)\s+budget/i);
  const location = (locMatch?.[1] || "Your Destination").trim();
  const days = Math.min(Math.max(parseInt(locMatch?.[2] || "3", 10), 1), 7);
  const travelers = locMatch?.[3] || "Traveler";
  const budget = locMatch?.[4] || "moderate";

  const priceByBudget = {
    cheap: "$35 - $65 per night",
    moderate: "$75 - $130 per night",
    luxary: "$180 - $350 per night",
  };
  const hotelPrice = priceByBudget[budget] || priceByBudget.moderate;

  const hotelOptions = [
    {
      hotelName: `${location} Central Heritage Inn`,
      hotelAddress: `Main City Center, ${location}`,
      price: hotelPrice,
      hotelImageUrl: null,
      geoCoordinates: { latitude: 25.2138, longitude: 75.8648 },
      rating: 4.3,
      description: `Comfortable stay in the heart of ${location}, close to major landmarks and dining.`,
    },
    {
      hotelName: `Grand ${location} Residency`,
      hotelAddress: `Station Road, ${location}`,
      price: hotelPrice,
      hotelImageUrl: null,
      geoCoordinates: { latitude: 25.219, longitude: 75.871 },
      rating: 4.5,
      description: `Well-rated accommodation in ${location} ideal for ${travelers.replace("_", " ")} trips.`,
    },
    {
      hotelName: `${location} Riverside Retreat`,
      hotelAddress: `Scenic View Avenue, ${location}`,
      price: hotelPrice,
      hotelImageUrl: null,
      geoCoordinates: { latitude: 25.208, longitude: 75.859 },
      rating: 4.2,
      description: `Relaxing stay with easy access to local attractions in ${location}.`,
    },
  ];

  const dayThemes = [
    "City Highlights & Heritage",
    "Culture, Markets & Local Cuisine",
    "Parks, Scenic Views & Relaxation",
    "Museums & Hidden Gems",
    "Day Excursion & Nature",
    "Shopping & Waterfront",
    "Leisure & Departure",
  ];

  const itinerary = {};
  for (let d = 1; d <= days; d++) {
    itinerary[`day${d}`] = {
      theme: dayThemes[(d - 1) % dayThemes.length],
      bestTimeToVisit: d % 2 === 1 ? "Morning & Evening" : "Afternoon & Sunset",
      plan: [
        {
          placeName: `${location} Old Town & Landmark Square`,
          placeDetails: `Explore the iconic historic quarter and architecture of ${location}.`,
          placeImageUrl: null,
          geoCoordinates: { latitude: 25.2138, longitude: 75.8648 },
          ticketPricing: "Free - $5",
          rating: 4.6,
          timeTravel: "15 mins from city center",
        },
        {
          placeName: `${location} Cultural Museum & Gardens`,
          placeDetails: `Discover local history, art, and tranquil gardens in ${location}.`,
          placeImageUrl: null,
          geoCoordinates: { latitude: 25.216, longitude: 75.868 },
          ticketPricing: "$5 - $10",
          rating: 4.4,
          timeTravel: "20 mins drive",
        },
        {
          placeName: `${location} Local Bazaar & Food Street`,
          placeDetails: `Sample authentic regional cuisine and shop for local crafts in ${location}.`,
          placeImageUrl: null,
          geoCoordinates: { latitude: 25.211, longitude: 75.862 },
          ticketPricing: "Free entry",
          rating: 4.5,
          timeTravel: "10 mins drive",
        },
      ],
    };
  }

  return JSON.stringify({
    tripDetails: {
      location,
      duration: `${days} Days`,
      travelers,
      budget,
    },
    hotelOptions,
    itinerary,
  });
}

module.exports.chatSession = {
  async sendMessage(promptText) {
    try {
      if (!apiKey) {
        return { response: { text: () => buildFallbackTripPlan(promptText) } };
      }
      if (apiKey.startsWith("AQ.")) {
        const url = `https://aiplatform.googleapis.com/v1/publishers/google/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(apiKey)}`;
        const { data } = await axios.post(url, {
          contents: [...baseHistory, { role: "user", parts: [{ text: promptText }] }],
          generationConfig,
        });
        const text = data?.candidates?.[0]?.content?.parts?.[0]?.text || "";
        return { response: { text: () => text } };
      }
      return await sdkChatSession.sendMessage(promptText);
    } catch (error) {
      console.warn("Gemini API unavailable, using local fallback trip generator:", error.response?.data?.error?.message || error.message);
      return { response: { text: () => buildFallbackTripPlan(promptText) } };
    }
  },
};
