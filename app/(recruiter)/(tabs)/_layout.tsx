import { Tabs } from "expo-router";
import {
  BriefcaseBusiness,
  CircleUserRound,
  House,
  Users,
} from "lucide-react-native";
import { colors } from "../../../theme/colors";

export default function RecruiterTabsLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,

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
        name="candidates"
        options={{
          title: "Candidates",

          tabBarIcon: ({ color, size }: { color: string; size: number }) => (
            <Users color={color} size={size} />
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
