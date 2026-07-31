import { Company } from "./company";

export interface Job {
  id: string;
  title: string;
  company: Company;
  location: string;
  employmentType: "Full-time" | "Part-time" | "Contract";
  salary?: string;
  matchScore?: number;
}
