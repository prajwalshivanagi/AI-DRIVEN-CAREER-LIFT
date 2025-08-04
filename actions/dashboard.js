"use server";

import { db } from "@/lib/prisma";
import { auth } from "@clerk/nextjs/server";
import { GoogleGenerativeAI } from "@google/generative-ai";
import { insightSchema } from "@/app/lib/schema";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

export const generateAIInsights = async (industry) => {
  const prompt = `
  Analyze the current state of the ${industry} industry in India and provide insights in ONLY the following JSON format without any additional notes or explanations:
  
  {
    "salaryRanges": [
      { 
        "role": "string", 
        "min": number, 
        "max": number, 
        "median": number, 
        "companyName": "string",
        "domain": "string",
        "location": "string",
        "expectedSalary": "string",
        "jobDescription": "string"
      }
    ],
    "growthRate": number,
    "demandLevel": "High" | "Medium" | "Low",
    "topSkills": ["skill1", "skill2", "skill3", "skill4", "skill5"],
    "marketOutlook": "Positive" | "Neutral" | "Negative",
    "keyTrends": ["trend1", "trend2", "trend3", "trend4", "trend5"],
    "recommendedSkills": ["skill1", "skill2", "skill3", "skill4", "skill5"]
  }
  
  IMPORTANT:
  - The insights must be tailored specifically to the "${industry}" industry in India.
  - Include ONLY valid JSON with double quotes. No markdown or comments.
  - The "salaryRanges" array should include 10 mid-level roles relevant to the "${industry}" sector in India.
  - Use realistic Indian companies (mid-sized or well-known in the field), Indian city locations, and expected salaries in INR.
  - Ensure "jobDescription" briefly explains the job role, required skills, and responsibilities.
  - Provide realistic and up-to-date data for growthRate, skills, and trends.
  `;

  const result = await model.generateContent(prompt);
  const response = result.response;
  const text = response.text();
  let cleanedText;
  try {
    cleanedText = text.replace(/```(?:json)?\n?/g, "").trim();
    const parsed = JSON.parse(cleanedText);
    const validated = insightSchema.parse(parsed); // Zod validation
    return validated;
  } catch (error) {
    console.error("❌ AI insight parsing/validation failed:", error);
    console.error("Raw AI response:", cleanedText);
    throw new Error("AI response is not valid or doesn't match expected schema.");
  }
};

export async function getIndustryInsights() {
  const { userId } = await auth();
  if (!userId) throw new Error("Unauthorized");

  const user = await db.user.findUnique({
    where: { clerkUserId: userId },
    include: {
      industryInsight: true,
    },
  });

  if (!user) throw new Error("User not found");

  if (!user.industryInsight) {
    const insights = await generateAIInsights(user.industry);
    console.log(insights);

    const industryInsight = await db.industryInsight.create({
      data: {
        industry: user.industry,
        growthRate: insights.growthRate,
        demandLevel: insights.demandLevel,
        marketOutlook: insights.marketOutlook,
        topSkills: insights.topSkills,
        keyTrends: insights.keyTrends,
        recommendedSkills: insights.recommendedSkills,
        salaryRanges: insights.salaryRanges.map((item) => ({
          ...item,
        })),  // since this is a Json[] field
        nextUpdate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
      },
    });

    return industryInsight;
  }

  return user.industryInsight;
}
