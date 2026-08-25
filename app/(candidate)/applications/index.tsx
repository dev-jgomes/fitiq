import { ApplicationCard } from "@/components/candidate-home/ApplicationCard";
import { candidateHomeMock } from "@/mocks/candidate-home";
import { useRouter } from "expo-router";
import { styled } from "nativewind";
import { ScrollView, Text, TouchableOpacity, View } from "react-native";
import {
  SafeAreaView as RNSafeAreaView,
  useSafeAreaInsets,
} from "react-native-safe-area-context";

const SafeAreaView = styled(RNSafeAreaView);

export default function ApplicationsScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();

  const { recentApplications } = candidateHomeMock;

  return (
    <SafeAreaView className="flex-1 bg-white">
      <View className="flex-row items-center justify-between px-4 pt-4">
        <TouchableOpacity onPress={() => router.back()} className="px-2 py-2">
          <Text className="text-[15px] text-blue-600">Back</Text>
        </TouchableOpacity>
        <Text className="text-[20px] font-semibold text-slate-900">
          Applications
        </Text>
        <TouchableOpacity
          onPress={() => router.push("/jobs")}
          className="px-2 py-2"
        >
          <Text className="text-blue-600">Jobs</Text>
        </TouchableOpacity>
      </View>

      <ScrollView
        contentContainerStyle={{
          padding: 16,
          paddingBottom: insets.bottom + 60,
        }}
      >
        <View className="space-y-3">
          {recentApplications.map((app) => (
            <TouchableOpacity
              key={app.id}
              onPress={() => router.push(`/applications/${app.id}`)}
            >
              <ApplicationCard application={app} />
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
