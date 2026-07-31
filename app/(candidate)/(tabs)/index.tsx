import { styled } from "nativewind";
import { Text } from "react-native";
import { SafeAreaView as RNSafeAreaView } from "react-native-safe-area-context";
const SafeAreaView = styled(RNSafeAreaView);

export default function CandidateHomeScreen() {
  return (
    <SafeAreaView className="flex-1 p-2">
      <Text>Candidate Home Screen</Text>
    </SafeAreaView>
  );
}
