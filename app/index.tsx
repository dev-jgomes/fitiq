import { Redirect } from "expo-router";

export default function Index() {
  // TODO:
  // Replace this with Clerk authentication later.

  const isAuthenticated = false; // Replace this with actual authentication logic
  const role = "candidate"; // candidate | recruiter

  if (!isAuthenticated) {
    return <Redirect href="/(auth)/sign-in" />;
  }

  if (role === "candidate") {
    return <Redirect href="/(candidate)/(tabs)/home" />;
  }

  return <Redirect href="/(recruiter)/(tabs)/home" />;
}
