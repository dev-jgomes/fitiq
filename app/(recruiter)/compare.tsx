import { useRouter } from "expo-router";
import { useState } from "react";
import { Pressable, Text, View } from "react-native";

const mockCandidates = [
  { id: "c1", name: "Alice Johnson", role: "Senior Engineer", score: 92 },
  { id: "c2", name: "Bob Smith", role: "Frontend Engineer", score: 87 },
  { id: "c3", name: "Carla Ruiz", role: "Mobile Engineer", score: 90 },
];

export default function CandidateCompare() {
  const router = useRouter();
  const [left, setLeft] = useState(mockCandidates[0].id);
  const [right, setRight] = useState(mockCandidates[1].id);

  const leftCandidate = mockCandidates.find((c) => c.id === left)!;
  const rightCandidate = mockCandidates.find((c) => c.id === right)!;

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

      <Text className="text-2xl font-bold mb-4">Compare Candidates</Text>

      <View className="mb-4 flex-row">
        <View className="flex-1 mr-2">
          <Text className="mb-2">Left</Text>
          {mockCandidates.map((c) => (
            <Pressable
              key={c.id}
              onPress={() => setLeft(c.id)}
              accessibilityRole="button"
              accessibilityLabel={`Select ${c.name} as left candidate`}
              className={`mb-2 rounded p-2 ${left === c.id ? "bg-blue-100" : ""}`}
            >
              <Text>{`${c.name} (${c.score}%)`}</Text>
            </Pressable>
          ))}
        </View>

        <View className="flex-1 ml-2">
          <Text className="mb-2">Right</Text>
          {mockCandidates.map((c) => (
            <Pressable
              key={c.id}
              onPress={() => setRight(c.id)}
              accessibilityRole="button"
              accessibilityLabel={`Select ${c.name} as right candidate`}
              className={`mb-2 rounded p-2 ${right === c.id ? "bg-blue-100" : ""}`}
            >
              <Text>{`${c.name} (${c.score}%)`}</Text>
            </Pressable>
          ))}
        </View>
      </View>

      <View className="flex-row">
        <View className="flex-1 p-3 border rounded mr-2">
          <Text className="font-semibold">{leftCandidate.name}</Text>
          <Text className="text-slate-600">{leftCandidate.role}</Text>
          <Text className="mt-2">Score: {leftCandidate.score}%</Text>
        </View>

        <View className="flex-1 p-3 border rounded ml-2">
          <Text className="font-semibold">{rightCandidate.name}</Text>
          <Text className="text-slate-600">{rightCandidate.role}</Text>
          <Text className="mt-2">Score: {rightCandidate.score}%</Text>
        </View>
      </View>
    </View>
  );
}
