import { JobCard } from "@/components/candidate-home/JobCard";
import { MetricCard } from "@/components/candidate-home/MetricCard";
import { candidateHomeMock } from "@/mocks/candidate-home";
import { useRouter } from "expo-router";
import { Pressable, ScrollView, Text, View } from "react-native";

export default function RecruiterHomeTab() {
  const router = useRouter();

  return (
    <ScrollView className="flex-1 p-4">
      <Text className="text-2xl font-bold mb-4">Dashboard</Text>

      <View className="grid grid-cols-3 gap-3 mb-6">
        <MetricCard
          value={candidateHomeMock.metrics.fitScore}
          label="Average Fit"
          accent="bg-white"
          text="text-slate-900"
          dot="bg-blue-500"
        />
        <MetricCard
          value={candidateHomeMock.metrics.cvScore}
          label="CV Quality"
          accent="bg-white"
          text="text-slate-900"
          dot="bg-green-500"
        />
        <MetricCard
          value={`${candidateHomeMock.metrics.assessmentProgress}%`}
          label="Assessment Progress"
          accent="bg-white"
          text="text-slate-900"
          dot="bg-yellow-400"
        />
      </View>

      <Text className="text-xl font-semibold mb-3">Recent Jobs</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        {candidateHomeMock.recommendedJobs.map((job) => (
          <Pressable
            key={job.id}
            onPress={() => router.push(`/(recruiter)/job/${job.id}`)}
            accessibilityRole="button"
            accessibilityLabel={`Open job ${job.title} at ${job.company.name}`}
            className="p-1"
          >
            <JobCard job={job} />
          </Pressable>
        ))}
      </ScrollView>
    </ScrollView>
  );
}
