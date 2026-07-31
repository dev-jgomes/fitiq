import type { CandidateHome } from "@/types";

export const candidateHomeMock: CandidateHome = {
  user: {
    firstName: "João",
    avatar:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=300&q=80",
  },

  metrics: {
    fitScore: 87,
    cvScore: 92,
    assessmentProgress: 72,
  },

  nextAction: {
    title: "Complete your Work Style Assessment",
    description:
      "Finish the remaining questions to improve your match accuracy.",
    progress: 72,
  },

  recommendedJobs: [
    {
      id: "job-1",
      title: "React Native Developer",
      company: {
        id: "company-1",
        name: "Spotify",
        logo: "https://logo.clearbit.com/spotify.com",
        location: "Stockholm, Sweden",
      },
      location: "Remote",
      employmentType: "Full-time",
      salary: "€55k - €70k",
      matchScore: 94,
    },
    {
      id: "job-2",
      title: "Frontend Engineer",
      company: {
        id: "company-2",
        name: "Stripe",
        logo: "https://logo.clearbit.com/stripe.com",
        location: "Dublin, Ireland",
      },
      location: "Hybrid",
      employmentType: "Full-time",
      salary: "€60k - €75k",
      matchScore: 91,
    },
    {
      id: "job-3",
      title: "Mobile Software Engineer",
      company: {
        id: "company-3",
        name: "Notion",
        logo: "https://logo.clearbit.com/notion.so",
        location: "Remote",
      },
      location: "Remote",
      employmentType: "Full-time",
      salary: "€65k - €80k",
      matchScore: 89,
    },
  ],

  recentApplications: [
    {
      id: "application-1",
      company: "Airbnb",
      role: "React Native Engineer",
      status: "Interview",
    },
    {
      id: "application-2",
      company: "Shopify",
      role: "Frontend Developer",
      status: "Reviewing",
    },
    {
      id: "application-3",
      company: "Revolut",
      role: "Mobile Engineer",
      status: "Applied",
    },
  ],
};
