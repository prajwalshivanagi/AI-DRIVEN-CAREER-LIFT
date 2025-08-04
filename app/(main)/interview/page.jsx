import { getAssessments } from "@/actions/interview";
import QuizList from "./_components/quiz-list";
import PerformanceChart from "./_components/performance-chart";
import StatsCards from "./_components/stats-card";
import Image from "next/image";

export default async function InterviewPrepPage() {
  const assessments = await getAssessments();

  return (
    <div className="space-y-12">
      {/* Page Title */}
      <div className="flex items-center justify-between mb-5">
        <h1 className="text-6xl font-bold gradient-title2">
          Interview Preparation
        </h1>
      </div >

      

      {/* Stats and Charts */}
      <div className="space-y-8">
        <StatsCards assessments={assessments} />
        <PerformanceChart assessments={assessments} />
        <QuizList assessments={assessments} />
      </div>
    </div>
  );
}
