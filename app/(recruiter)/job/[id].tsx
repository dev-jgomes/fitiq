import { candidateHomeMock } from "@/mocks/candidate-home";
import { useLocalSearchParams, useRouter } from "expo-router";
import { Pressable, Text, View } from "react-native";

export default function RecruiterJobDetail() {
  const router = useRouter();
  const { id } = useLocalSearchParams();

  const job = candidateHomeMock.recommendedJobs.find((j) => j.id === id);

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

      {!job ? (
        <Text>No job found.</Text>
      ) : (
        <View>
          <Text className="text-xl font-bold">{job.title}</Text>
          <Text className="text-slate-600 mt-1">
            {job.company.name} • {job.location}
          </Text>
          <Text className="mt-4 text-lg font-semibold">{job.salary}</Text>
          <Text className="mt-2 text-slate-700">Match: {job.matchScore}%</Text>
        </View>
      )}
    </View>
  );
}
