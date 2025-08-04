"use server";

import { db } from "@/lib/prisma";
import { auth } from "@clerk/nextjs/server";
import { generateAIInsights } from "./dashboard";

export async function updateUser(data) {
  const { userId } = await auth();
  if (!userId) throw new Error("Unauthorized");

  const user = await db.user.findUnique({
    where: { clerkUserId: userId },
  });

  if (!user) throw new Error("User not found");

  try {
    // First, check if the insight exists
    let industryInsight = await db.industryInsight.findUnique({
      where: { industry: data.industry },
    });

    // If not, generate insights BEFORE the transaction
    if (!industryInsight) {
      const insights = await generateAIInsights(data.industry);

      // Now insert into DB
      industryInsight = await db.industryInsight.create({
        data: {
          industry: data.industry,
          growthRate: insights.growthRate,
          demandLevel: insights.demandLevel,
          marketOutlook: insights.marketOutlook,
          topSkills: insights.topSkills,
          keyTrends: insights.keyTrends,
          recommendedSkills: insights.recommendedSkills,
          salaryRanges: insights.salaryRanges,
          nextUpdate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
        },
      });
    }

    // Only then run the transaction to update the user
    const updatedUser = await db.user.update({
      where: { id: user.id },
      data: {
        industry: data.industry,
        experience: data.experience,
        bio: data.bio,
        skills: data.skills,
      },
    });

    // Return success response that matches frontend expectations
    return { 
      success: true, 
      data: updatedUser 
    };
  } catch (error) {
    console.error("Error updating user and industry:", error.message);
    // Return error response that matches frontend expectations
    return { 
      success: false, 
      error: error.message 
    };
  }
}

export async function getUserOnboardingStatus() {
    const { userId } = await auth();
    if (!userId) throw new Error("Unauthorized");

    const user = await db.user.findUnique({
        where: {
            clerkUserId: userId,
        },
    });

    if (!user) throw new Error("User not found");

    try {
        return {
            isOnboarded: !!user?.industry, // Check if the user has an industry value
        };
    } catch (error) {
        console.error("Error checking onboarding status:", error.message);
        throw new Error("Failed to check onboarding status");
    }
}

