import { db } from "@/lib/prisma";
import { inngest } from "./client";
import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

export const generateIndustryInsights = inngest.createFunction(
  { name: "Generate Industry Insights" },
  { cron: "0 0 * * 0" }, // every Sunday at midnight
  async ({ step }) => {
    // Fetch all industries with existing insights
    const industries = await step.run("Fetch industries", async () =>
      db.industryInsight.findMany({ select: { industry: true } })
    );

    for (const { industry } of industries) {
      const prompt = `
        Analyze the current state of the ${industry} industry and provide insights in ONLY the following JSON format without any additional notes or explanations:
        {
          "salaryRanges": [
            { "role": "string", "min": number, "max": number, "median": number, "location": "string" }
          ],
          "growthRate": number,
          "demandLevel": "High" | "Medium" | "Low",
          "topSkills": ["skill1", "skill2", "skill3", "skill4", "skill5"],
          "marketOutlook": "Positive" | "Neutral" | "Negative",
          "keyTrends": ["trend1", "trend2", "trend3", "trend4", "trend5"],
          "recommendedSkills": ["skill1", "skill2", "skill3", "skill4", "skill5"]
        }

        IMPORTANT: Return ONLY the JSON. No additional text, notes, or markdown formatting.
        Include 5 common roles for salary ranges.
        Growth rate should be a percentage.
        Include 5 skills and trends.
      `;

      const res = await step.ai.wrap(
        "gemini",
        async (p) => model.generateContent(p),
        prompt
      );

      const rawText = res.response.candidates[0].content.parts[0].text || "";
      const cleanedText = rawText.replace(/```(?:json)?\n?/g, "").trim();

      try {
        const insights = JSON.parse(cleanedText);

        await step.run(`Update ${industry} insights`, async () => {
          await db.industryInsight.update({
            where: { industry },
            data: {
              ...insights,
              lastUpdated: new Date(),
              nextUpdate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
            },
          });
        });
      } catch (err) {
        console.error(`Failed to update insights for industry "${industry}":`, err);
      }
    }
  }
);
