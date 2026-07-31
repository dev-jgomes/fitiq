import { Job } from "../shared/job";

export interface CandidateHome {
  user: CandidateSummary;
  metrics: HomeMetrics;
  recommendedJobs: Job[];
  recentApplications: RecentApplication[];
  nextAction: NextAction;
}

export interface CandidateSummary {
  firstName: string;
  avatar?: string;
}

export interface HomeMetrics {
  fitScore: number;
  cvScore: number;
  assessmentProgress: number;
}

export interface RecentApplication {
  id: string;
  company: string;
  role: string;
  status: "Applied" | "Reviewing" | "Interview";
}

export interface NextAction {
  title: string;
  description: string;
  progress: number;
}
