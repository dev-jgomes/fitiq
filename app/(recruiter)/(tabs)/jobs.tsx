import { JobCard } from "@/components/candidate-home/JobCard";
import { candidateHomeMock } from "@/mocks/candidate-home";
import { useRouter } from "expo-router";
import { FlatList, Pressable, Text, View } from "react-native";

export default function RecruiterJobsTab() {
  const router = useRouter();

  return (
    <View className="flex-1 p-4">
      <Text className="text-2xl font-bold mb-4">Jobs</Text>

      <FlatList
        data={candidateHomeMock.recommendedJobs}
        keyExtractor={(item) => item.id}
        horizontal={false}
        renderItem={({ item }) => (
          <Pressable
            onPress={() => router.push(`/(recruiter)/job/${item.id}`)}
            accessibilityRole="button"
            accessibilityLabel={`Open job ${item.title} at ${item.company.name}`}
            className="mb-4 p-1"
          >
            <JobCard job={item} />
          </Pressable>
        )}
      />
    </View>
  );
}
