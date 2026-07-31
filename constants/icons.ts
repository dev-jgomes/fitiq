import {
  Brain,
  BriefcaseBusiness,
  CircleUserRound,
  House,
  Users,
} from "lucide-react-native";

export const icons = {
  home: House,
  jobs: BriefcaseBusiness,
  assessment: Brain,
  profile: CircleUserRound,
  candidates: Users,
};

export type Iconkey = keyof typeof icons;
