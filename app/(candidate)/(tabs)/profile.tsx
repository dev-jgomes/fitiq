import { candidateHomeMock } from "@/mocks/candidate-home";
import { useRouter } from "expo-router";
import { styled } from "nativewind";
import { Image, ScrollView, Text, TouchableOpacity, View } from "react-native";
import {
  SafeAreaView as RNSafeAreaView,
  useSafeAreaInsets,
} from "react-native-safe-area-context";

const SafeAreaView = styled(RNSafeAreaView);

export default function CandidateProfileScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { user, metrics } = candidateHomeMock;

  return (
    <SafeAreaView className="flex-1 bg-white">
      <ScrollView showsVerticalScrollIndicator={false}>
        <View className="px-4 pt-6">
          <Text className="text-[20px] font-semibold text-slate-900">
            Profile
          </Text>
        </View>

        <View className="px-4" style={{ paddingBottom: insets.bottom + 40 }}>
          <View className="items-center mt-6">
            <Image
              source={{ uri: user.avatar }}
              className="h-24 w-24 rounded-full"
            />
            <Text className="mt-3 text-[18px] font-semibold text-slate-900">
              {user.firstName}
            </Text>
          </View>

          <View className="mt-6 grid grid-cols-3 gap-3">
            <View className="rounded-2xl border border-slate-200 bg-white p-4 items-center">
              <Text className="text-[18px] font-semibold text-slate-900">
                {metrics.fitScore}
              </Text>
              <Text className="mt-1 text-[12px] text-slate-500">Fit Score</Text>
            </View>
            <View className="rounded-2xl border border-slate-200 bg-white p-4 items-center">
              <Text className="text-[18px] font-semibold text-slate-900">
                {metrics.cvScore}
              </Text>
              <Text className="mt-1 text-[12px] text-slate-500">CV Score</Text>
            </View>
            <View className="rounded-2xl border border-slate-200 bg-white p-4 items-center">
              <Text className="text-[18px] font-semibold text-slate-900">
                {metrics.assessmentProgress}%
              </Text>
              <Text className="mt-1 text-[12px] text-slate-500">
                Assessment
              </Text>
            </View>
          </View>

          <View className="mt-6 rounded-2xl border border-slate-200 bg-white p-4">
            <Text className="text-[14px] font-medium text-slate-700">
              Resume
            </Text>
            <Text className="mt-2 text-[13px] text-slate-600">
              No CV uploaded
            </Text>
            <TouchableOpacity
              onPress={() => router.push("/cv/upload")}
              className="mt-3 rounded-full bg-slate-100 px-3 py-2"
            >
              <Text className="text-[13px] text-slate-800">Upload CV</Text>
            </TouchableOpacity>
          </View>

          <TouchableOpacity
            onPress={() => router.push("/profile/edit")}
            className="mt-6 rounded-full bg-blue-600 px-4 py-3"
          >
            <Text className="text-[14px] font-semibold text-white text-center">
              Edit Profile
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => router.push("/settings")}
            className="mt-3 rounded-full bg-slate-100 px-4 py-3"
          >
            <Text className="text-[14px] text-slate-800 text-center">
              Settings
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
