import { Slot } from "expo-router";
import { Text, View } from "react-native";

export default function RecruiterLayout() {
  return (
    <View style={{ flex: 1 }}>
      <Text>Recruiter Layout</Text>
      <Slot />
    </View>
  );
}
