export interface RecruiterHome {
  recruiterName: string;

  stats: RecruiterStats;

  activeJobs: ActiveJob[];

  topCandidates: TopCandidate[];
}

export interface RecruiterStats {
  newApplicants: number;
  activeJobs: number;
  interviews: number;
}

export interface ActiveJob {
  id: string;
  title: string;
  applicants: number;
}

export interface TopCandidate {
  id: string;
  name: string;
  matchScore: number;
}
