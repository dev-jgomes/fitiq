import { useRouter } from "expo-router";
import { styled } from "nativewind";
import { useState } from "react";
import { Text, TextInput, TouchableOpacity, View } from "react-native";
import {
  SafeAreaView as RNSafeAreaView,
  useSafeAreaInsets,
} from "react-native-safe-area-context";

const SafeAreaView = styled(RNSafeAreaView);

export default function ProfileEditScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const [name, setName] = useState("");

  function handleSave() {
    // Mock save
    router.back();
  }

  return (
    <SafeAreaView className="flex-1 bg-white">
      <View className="flex-row items-center justify-between px-4 pt-4">
        <TouchableOpacity onPress={() => router.back()} className="px-2 py-2">
          <Text className="text-[15px] text-blue-600">Back</Text>
        </TouchableOpacity>
        <Text className="text-[16px] font-semibold text-slate-900">
          Edit Profile
        </Text>
        <View className="w-12" />
      </View>

      <View className="px-4" style={{ paddingBottom: insets.bottom + 40 }}>
        <Text className="mt-6 text-[13px] text-slate-700">Name</Text>
        <TextInput
          value={name}
          onChangeText={setName}
          className="mt-2 rounded-xl border border-slate-200 p-3"
        />

        <TouchableOpacity
          onPress={handleSave}
          className="mt-6 rounded-full bg-blue-600 px-4 py-3"
        >
          <Text className="text-[14px] font-semibold text-white text-center">
            Save
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}
