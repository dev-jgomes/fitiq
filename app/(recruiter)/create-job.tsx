import { useRouter } from "expo-router";
import { useState } from "react";
import { Alert, Pressable, Text, TextInput, View } from "react-native";

export default function CreateJob() {
  const router = useRouter();
  const [title, setTitle] = useState("");
  const [location, setLocation] = useState("");
  const [salary, setSalary] = useState("");

  const handleSubmit = () => {
    // Mock submit — replace with API call later
    Alert.alert("Job created", `${title} — ${location} — ${salary}`);
    router.back();
  };

  return (
    <View className="flex-1 p-4">
      <Pressable onPress={() => router.back()} className="mb-4">
        <Text className="text-blue-600">Back</Text>
      </Pressable>

      <Text className="text-xl font-bold mb-4">Create Job</Text>

      <Text className="mb-2">Title</Text>
      <TextInput
        value={title}
        onChangeText={setTitle}
        placeholder="e.g. Senior Mobile Engineer"
        accessibilityLabel="Job title"
        accessibilityHint="Enter the job title for the new job"
        className="mb-3 rounded border px-3 py-2"
      />

      <Text className="mb-2">Location</Text>
      <TextInput
        value={location}
        onChangeText={setLocation}
        placeholder="Remote / City"
        accessibilityLabel="Location"
        accessibilityHint="Enter the job location"
        className="mb-3 rounded border px-3 py-2"
      />

      <Text className="mb-2">Salary</Text>
      <TextInput
        value={salary}
        onChangeText={setSalary}
        placeholder="€50k - €70k"
        accessibilityLabel="Salary"
        accessibilityHint="Enter salary range"
        className="mb-4 rounded border px-3 py-2"
      />

      <Pressable
        onPress={handleSubmit}
        accessibilityRole="button"
        accessibilityLabel="Create job"
        accessibilityHint="Creates a new job with the entered details"
        className="rounded bg-blue-600 px-4 py-3"
      >
        <Text className="text-white text-center font-semibold">Create</Text>
      </Pressable>
    </View>
  );
}
