import { JobCard } from "@/components/candidate-home/JobCard";
import { candidateHomeMock } from "@/mocks/candidate-home";
import { useRouter } from "expo-router";
import { styled } from "nativewind";
import { ScrollView, Text, TouchableOpacity, View } from "react-native";
import {
  SafeAreaView as RNSafeAreaView,
  useSafeAreaInsets,
} from "react-native-safe-area-context";

const SafeAreaView = styled(RNSafeAreaView);

export default function CandidateJobsScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { recommendedJobs } = candidateHomeMock;

  return (
    <SafeAreaView className="flex-1 bg-white">
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingHorizontal: 12,
          paddingBottom: insets.bottom + 80,
        }}
      >
        <View className="mt-4 mb-4">
          <Text className="text-[20px] font-semibold text-slate-900">Jobs</Text>
          <Text className="mt-1 text-[13px] text-slate-500">
            Explore openings tailored for you
          </Text>
        </View>

        <View className="mt-4">
          <Text className="mb-3 text-[16px] font-semibold text-slate-900">
            Recommended
          </Text>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ paddingRight: 12 }}
          >
            {recommendedJobs.map((job) => (
              <TouchableOpacity
                key={job.id}
                onPress={() => router.push(`/job/${job.id}`)}
              >
                <JobCard job={job} />
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        <View className="mt-6">
          <Text className="mb-3 text-[16px] font-semibold text-slate-900">
            All Openings
          </Text>
          <View className="space-y-3">
            {recommendedJobs.map((job) => (
              <TouchableOpacity
                key={job.id}
                onPress={() => router.push(`/job/${job.id}`)}
                className="rounded-2xl border border-slate-200 bg-white p-4"
              >
                <Text className="text-[13px] font-medium text-slate-500">
                  {job.company.name}
                </Text>
                <Text className="mt-1 text-[16px] font-semibold text-slate-900">
                  {job.title}
                </Text>
                <Text className="mt-1 text-[13px] text-slate-500">
                  {job.location} • {job.employmentType}
                </Text>
                <Text className="mt-3 text-[13px] font-medium text-slate-700">
                  {job.salary}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
