import { useRouter } from "expo-router";
import { styled } from "nativewind";
import { useState } from "react";
import { Alert, Text, TouchableOpacity, View } from "react-native";
import {
  SafeAreaView as RNSafeAreaView,
  useSafeAreaInsets,
} from "react-native-safe-area-context";

const SafeAreaView = styled(RNSafeAreaView);

export default function CVUploadScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const [fileName, setFileName] = useState<string | null>(null);

  async function pickFile() {
    try {
      const DocumentPicker = await import("expo-document-picker");
      const res = await DocumentPicker.getDocumentAsync({ type: "*/*" });
      if (res.type === "success") {
        setFileName(res.name ?? "selected-file");
      }
    } catch (e) {
      Alert.alert(
        "Missing dependency",
        "expo-document-picker is not installed. Run `expo install expo-document-picker` to enable file selection.",
      );
    }
  }

  function handleUpload() {
    if (!fileName) {
      Alert.alert("No file", "Please select a file first");
      return;
    }

    // Mock upload
    Alert.alert("Uploaded", `${fileName} uploaded (mock)`);
    router.back();
  }

  return (
    <SafeAreaView className="flex-1 bg-white">
      <View className="flex-row items-center justify-between px-4 pt-4">
        <TouchableOpacity onPress={() => router.back()} className="px-2 py-2">
          <Text className="text-[15px] text-blue-600">Back</Text>
        </TouchableOpacity>
        <Text className="text-[16px] font-semibold text-slate-900">
          Upload CV
        </Text>
        <View className="w-12" />
      </View>

      <View className="px-4" style={{ paddingBottom: insets.bottom + 40 }}>
        <Text className="mt-6 text-[14px] text-slate-700">
          Upload your CV (PDF preferred)
        </Text>

        <TouchableOpacity
          onPress={pickFile}
          className="mt-4 rounded-xl border border-slate-200 bg-white px-4 py-3"
        >
          <Text className="text-[14px] text-slate-800">
            {fileName ? `Selected: ${fileName}` : "Select file"}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={handleUpload}
          className="mt-6 rounded-full bg-blue-600 px-4 py-3"
        >
          <Text className="text-[14px] font-semibold text-white text-center">
            Upload
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}
