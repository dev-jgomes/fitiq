import { useRouter } from "expo-router";
import { FlatList, Image, Pressable, Text, View } from "react-native";

const mockCandidates = [
  {
    id: "c1",
    name: "Alice Johnson",
    role: "Senior Engineer",
    score: 92,
    avatar:
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=200&q=80",
  },
  {
    id: "c2",
    name: "Bob Smith",
    role: "Frontend Engineer",
    score: 87,
    avatar:
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=200&q=80",
  },
  {
    id: "c3",
    name: "Carla Ruiz",
    role: "Mobile Engineer",
    score: 90,
    avatar:
      "https://images.unsplash.com/photo-1545996124-1f1d1f6f0c9a?w=200&q=80",
  },
];

export default function RecruiterCandidatesTab() {
  const router = useRouter();

  return (
    <View className="flex-1 p-4">
      <Text className="text-2xl font-bold mb-4">Candidates</Text>

      <FlatList
        data={mockCandidates}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <Pressable
            onPress={() => router.push(`/(recruiter)/candidate/${item.id}`)}
            accessibilityRole="button"
            accessibilityLabel={`Open candidate ${item.name}`}
            className="mb-4 flex-row items-center p-1"
          >
            <Image
              source={{ uri: item.avatar }}
              className="h-12 w-12 rounded-full mr-3"
              accessibilityLabel={`${item.name} avatar`}
            />
            <View>
              <Text className="font-semibold">{item.name}</Text>
              <Text className="text-slate-500">
                {item.role} — {item.score}%
              </Text>
            </View>
          </Pressable>
        )}
      />
    </View>
  );
}
