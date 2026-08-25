import { useRouter } from "expo-router";
import { Pressable, Text, View } from "react-native";

export default function RecruiterAnalytics() {
  const router = useRouter();

  return (
    <View className="flex-1 p-4">
      <Pressable
        onPress={() => router.back()}
        accessibilityRole="button"
        accessibilityLabel="Back"
        className="mb-4"
      >
        <Text className="text-blue-600">Back</Text>
      </Pressable>

      <Text className="text-xl font-bold">Analytics (stub)</Text>
    </View>
  );
}
