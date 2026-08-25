import { candidateHomeMock } from "@/mocks/candidate-home";
import { useLocalSearchParams, useRouter } from "expo-router";
import { styled } from "nativewind";
import {
  Alert,
  Image,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import {
  SafeAreaView as RNSafeAreaView,
  useSafeAreaInsets,
} from "react-native-safe-area-context";

const SafeAreaView = styled(RNSafeAreaView);

export default function CandidateJobDetailsScreen() {
  const insets = useSafeAreaInsets();
  const { id } = useLocalSearchParams();
  const router = useRouter();

  const job = candidateHomeMock.recommendedJobs.find((j) => j.id === id);

  if (!job) {
    return (
      <SafeAreaView className="flex-1 items-center justify-center bg-white">
        <Text className="text-slate-600">Job not found</Text>
      </SafeAreaView>
    );
  }

  function handleApply() {
    Alert.alert(
      "Application sent",
      `You applied to ${job!.title} at ${job!.company.name}`,
    );
    router.push("/applications");
  }

  return (
    <SafeAreaView className="flex-1 bg-white">
      <View className="flex-row items-center justify-between px-4 pt-4">
        <TouchableOpacity onPress={() => router.back()} className="px-2 py-2">
          <Text className="text-[15px] text-blue-600">Back</Text>
        </TouchableOpacity>
        <Text className="text-[16px] font-semibold text-slate-900">
          Job details
        </Text>
        <TouchableOpacity
          onPress={() => router.push("/applications")}
          className="px-2 py-2"
        >
          <Text className="text-[15px] text-blue-600">Applications</Text>
        </TouchableOpacity>
      </View>

      <ScrollView
        contentContainerStyle={{
          padding: 16,
          paddingBottom: insets.bottom + 40,
        }}
      >
        <View className="items-center">
          <Image
            source={{ uri: job.company.logo }}
            className="h-20 w-20 rounded-full"
          />
          <Text className="mt-3 text-[13px] font-medium text-slate-500">
            {job.company.name}
          </Text>
          <Text className="mt-2 text-[20px] font-semibold text-slate-900">
            {job.title}
          </Text>
          <Text className="mt-1 text-[13px] text-slate-500">
            {job.location} • {job.employmentType}
          </Text>
        </View>

        <View className="mt-6 rounded-2xl border border-slate-200 bg-white p-4">
          <Text className="text-[14px] font-semibold text-slate-900">
            About the role
          </Text>
          <Text className="mt-3 text-[13px] text-slate-600">
            This is a placeholder description for the role. In the real app this
            would come from the jobs API and include responsibilities,
            requirements and benefits.
          </Text>

          <View className="mt-4">
            <Text className="text-[13px] font-medium text-slate-700">
              Salary
            </Text>
            <Text className="mt-1 text-[13px] text-slate-600">
              {job.salary}
            </Text>
          </View>

          <View className="mt-4">
            <Text className="text-[13px] font-medium text-slate-700">
              Match
            </Text>
            <Text className="mt-1 text-[13px] text-slate-600">
              {job.matchScore ?? "—"}%
            </Text>
          </View>
        </View>

        <TouchableOpacity
          onPress={handleApply}
          className="mt-6 rounded-full bg-blue-600 px-4 py-3"
        >
          <Text className="text-[14px] font-semibold text-white text-center">
            Apply
          </Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}
