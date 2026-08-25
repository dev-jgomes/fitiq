import { useRouter } from "expo-router";
import { styled } from "nativewind";
import { useState } from "react";
import { Alert, Text, TouchableOpacity, View } from "react-native";
import {
  SafeAreaView as RNSafeAreaView,
  useSafeAreaInsets,
} from "react-native-safe-area-context";

const SafeAreaView = styled(RNSafeAreaView);

export default function AssessmentStartScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const [answer, setAnswer] = useState<string | null>(null);

  function handleNext() {
    if (!answer) {
      Alert.alert("Please choose an answer");
      return;
    }

    // Simple mock: push to result
    router.push("/assessment/result");
  }

  return (
    <SafeAreaView className="flex-1 bg-white">
      <View className="flex-row items-center justify-between px-4 pt-4">
        <TouchableOpacity onPress={() => router.back()} className="px-2 py-2">
          <Text className="text-[15px] text-blue-600">Back</Text>
        </TouchableOpacity>
        <Text className="text-[16px] font-semibold text-slate-900">
          Assessment
        </Text>
        <View className="w-12" />
      </View>

      <View
        className="flex-1 px-4"
        style={{ paddingBottom: insets.bottom + 40 }}
      >
        <Text className="mt-6 text-[16px] text-slate-800">
          Question 1: How do you prefer to work?
        </Text>

        <View className="mt-4 space-y-3">
          {[
            "Individually",
            "In small teams",
            "Large cross-functional teams",
          ].map((opt) => (
            <TouchableOpacity
              key={opt}
              onPress={() => setAnswer(opt)}
              className={`rounded-xl border p-3 ${answer === opt ? "border-blue-600 bg-blue-50" : "border-slate-200 bg-white"}`}
            >
              <Text className="text-[14px] text-slate-800">{opt}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <TouchableOpacity
          onPress={handleNext}
          className="mt-6 rounded-full bg-blue-600 px-4 py-3"
        >
          <Text className="text-[14px] font-semibold text-white text-center">
            Next
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}
