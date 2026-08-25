import { useLocalSearchParams, useRouter } from "expo-router";
import { Image, Pressable, Text, View } from "react-native";

const mockCandidates = [
  {
    id: "c1",
    name: "Alice Johnson",
    role: "Senior Engineer",
    score: 92,
    avatar:
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=200&q=80",
    bio: "Experienced full-stack engineer.",
  },
  {
    id: "c2",
    name: "Bob Smith",
    role: "Frontend Engineer",
    score: 87,
    avatar:
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=200&q=80",
    bio: "Frontend specialist with React expertise.",
  },
  {
    id: "c3",
    name: "Carla Ruiz",
    role: "Mobile Engineer",
    score: 90,
    avatar:
      "https://images.unsplash.com/photo-1545996124-1f1d1f6f0c9a?w=200&q=80",
    bio: "Mobile engineer focused on React Native.",
  },
];

export default function RecruiterCandidateDetail() {
  const router = useRouter();
  const { id } = useLocalSearchParams();

  const candidate = mockCandidates.find((c) => c.id === id);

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

      {!candidate ? (
        <Text>No candidate found.</Text>
      ) : (
        <View>
          <View className="flex-row items-center mb-4">
            <Image
              source={{ uri: candidate.avatar }}
              className="h-16 w-16 rounded-full mr-3"
              accessibilityLabel={`${candidate.name} avatar`}
            />
            <View>
              <Text className="text-lg font-bold">{candidate.name}</Text>
              <Text className="text-slate-600">{candidate.role}</Text>
            </View>
          </View>

          <Text className="mb-2">Score: {candidate.score}%</Text>
          <Text className="text-slate-700">{candidate.bio}</Text>
        </View>
      )}
    </View>
  );
}
