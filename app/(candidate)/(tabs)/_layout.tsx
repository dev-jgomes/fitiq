import { colors } from "@/theme/colors";
import { Tabs } from "expo-router";
import {
  Brain,
  BriefcaseBusiness,
  CircleUserRound,
  House,
} from "lucide-react-native";

export default function CandidateTabsLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,

        tabBarShowLabel: true,

        tabBarActiveTintColor: colors.primary,

        tabBarInactiveTintColor: colors.dark,

        tabBarStyle: {
          backgroundColor: colors.surface,
          height: 70,
          paddingBottom: 10,
          paddingTop: 10,
        },
      }}
    >
      <Tabs.Screen
        name="home"
        options={{
          title: "Home",

          tabBarIcon: ({ color, size }: { color: string; size: number }) => (
            <House color={color} size={size} />
          ),
        }}
      />

      <Tabs.Screen
        name="jobs"
        options={{
          title: "Jobs",

          tabBarIcon: ({ color, size }: { color: string; size: number }) => (
            <BriefcaseBusiness color={color} size={size} />
          ),
        }}
      />

      <Tabs.Screen
        name="assessment"
        options={{
          title: "Assessment",

          tabBarIcon: ({ color, size }: { color: string; size: number }) => (
            <Brain color={color} size={size} />
          ),
        }}
      />

      <Tabs.Screen
        name="profile"
        options={{
          title: "Profile",

          tabBarIcon: ({ color, size }: { color: string; size: number }) => (
            <CircleUserRound color={color} size={size} />
          ),
        }}
      />
    </Tabs>
  );
}
