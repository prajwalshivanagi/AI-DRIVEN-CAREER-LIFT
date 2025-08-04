import { Inngest } from "inngest";

export const inngest = new Inngest({
  id: "CareerLiftAi", // Unique app ID
  name: "careerLiftAi",
  credentials: {
    gemini: {
      apiKey: process.env.GEMINI_API_KEY,
    },
  },
});
