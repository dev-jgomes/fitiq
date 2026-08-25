import { useRouter } from "expo-router";
import { styled } from "nativewind";
import { Text, TouchableOpacity, View } from "react-native";
import {
  SafeAreaView as RNSafeAreaView,
  useSafeAreaInsets,
} from "react-native-safe-area-context";

const SafeAreaView = styled(RNSafeAreaView);

export default function RecommendationsScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();

  return (
    <SafeAreaView className="flex-1 bg-white">
      <View className="flex-row items-center justify-between px-4 pt-4">
        <TouchableOpacity onPress={() => router.back()} className="px-2 py-2">
          <Text className="text-[15px] text-blue-600">Back</Text>
        </TouchableOpacity>
        <Text className="text-[16px] font-semibold text-slate-900">
          Recommendations
        </Text>
        <View className="w-12" />
      </View>

      <View
        className="flex-1 items-center justify-center px-4"
        style={{ paddingBottom: insets.bottom + 40 }}
      >
        <Text className="text-slate-600">Recommendations Screen</Text>
      </View>
    </SafeAreaView>
  );
}
