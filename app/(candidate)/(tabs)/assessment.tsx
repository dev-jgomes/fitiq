import { candidateHomeMock } from "@/mocks/candidate-home";
import { useRouter } from "expo-router";
import { styled } from "nativewind";
import { Text, TouchableOpacity, View } from "react-native";
import {
  SafeAreaView as RNSafeAreaView,
  useSafeAreaInsets,
} from "react-native-safe-area-context";

const SafeAreaView = styled(RNSafeAreaView);

export default function CandidateAssessmentScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { nextAction } = candidateHomeMock;

  return (
    <SafeAreaView className="flex-1 bg-white">
      <View className="px-4 pt-6">
        <Text className="text-[20px] font-semibold text-slate-900">
          Assessment
        </Text>
        <Text className="mt-2 text-[14px] text-slate-600">
          {nextAction.title}
        </Text>
      </View>

      <View
        className="flex-1 justify-center px-4"
        style={{ paddingBottom: insets.bottom + 40 }}
      >
        <Text className="text-[14px] text-slate-700">
          {nextAction.description}
        </Text>

        <TouchableOpacity
          onPress={() => router.push("/assessment/start")}
          className="mt-6 self-start rounded-full bg-blue-600 px-4 py-3"
        >
          <Text className="text-[14px] font-semibold text-white">
            Continue Assessment
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}
