import { Slot } from "expo-router";
import { Text, View } from "react-native";

export default function CandidateLayout() {
  return (
    <View style={{ flex: 1 }}>
      <Text>Candidate Layout</Text>
      <Slot />
    </View>
  );
}
