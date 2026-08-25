import { useRouter } from "expo-router";
import { Pressable, Text, View } from "react-native";

export default function RecruiterProfileTab() {
  const router = useRouter();

  return (
    <View className="flex-1 p-4">
      <Text className="text-2xl font-bold mb-4">Profile</Text>

      <Text className="mb-2">Company: Acme Recruiting</Text>
      <Text className="mb-4">Role: Hiring Manager</Text>

      <Pressable
        onPress={() => router.push(`/(recruiter)/settings`)}
        accessibilityRole="button"
        accessibilityLabel="Open settings"
      >
        <Text className="text-blue-600">Settings</Text>
      </Pressable>
    </View>
  );
}
