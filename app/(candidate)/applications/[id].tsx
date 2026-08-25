import { candidateHomeMock } from "@/mocks/candidate-home";
import { useLocalSearchParams, useRouter } from "expo-router";
import { styled } from "nativewind";
import { Alert, ScrollView, Text, TouchableOpacity, View } from "react-native";
import {
  SafeAreaView as RNSafeAreaView,
  useSafeAreaInsets,
} from "react-native-safe-area-context";

const SafeAreaView = styled(RNSafeAreaView);

export default function ApplicationDetailsScreen() {
  const insets = useSafeAreaInsets();
  const { id } = useLocalSearchParams();
  const router = useRouter();

  const application = candidateHomeMock.recentApplications.find(
    (a) => a.id === id,
  );

  if (!application) {
    return (
      <SafeAreaView className="flex-1 items-center justify-center bg-white">
        <Text className="text-slate-600">Application not found</Text>
      </SafeAreaView>
    );
  }

  function handleWithdraw() {
    Alert.alert(
      "Withdrawn",
      `You withdrew your application to ${application!.company}`,
    );
    router.back();
  }

  return (
    <SafeAreaView className="flex-1 bg-white">
      <View className="flex-row items-center justify-between px-4 pt-4">
        <TouchableOpacity onPress={() => router.back()} className="px-2 py-2">
          <Text className="text-[15px] text-blue-600">Back</Text>
        </TouchableOpacity>
        <Text className="text-[16px] font-semibold text-slate-900">
          Application
        </Text>
        <View className="w-12" />
      </View>

      <ScrollView
        contentContainerStyle={{
          padding: 16,
          paddingBottom: insets.bottom + 40,
        }}
      >
        <View className="rounded-2xl border border-slate-200 bg-white p-4">
          <Text className="text-[15px] font-semibold text-slate-900">
            {application.company}
          </Text>
          <Text className="mt-1 text-[14px] text-slate-500">
            {application.role}
          </Text>

          <View className="mt-4">
            <Text className="text-[13px] font-medium text-slate-700">
              Status
            </Text>
            <Text className="mt-1 text-[13px] text-slate-600">
              {application.status}
            </Text>
          </View>

          <View className="mt-4">
            <Text className="text-[13px] font-medium text-slate-700">
              Timeline
            </Text>
            <Text className="mt-1 text-[13px] text-slate-600">
              No timeline data available (mock)
            </Text>
          </View>
        </View>

        <TouchableOpacity
          onPress={handleWithdraw}
          className="mt-6 rounded-full bg-rose-600 px-4 py-3"
        >
          <Text className="text-[14px] font-semibold text-white text-center">
            Withdraw Application
          </Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}
