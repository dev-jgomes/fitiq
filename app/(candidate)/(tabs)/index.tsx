import { ApplicationCard } from "@/components/candidate-home/ApplicationCard";
import { JobCard } from "@/components/candidate-home/JobCard";
import { MetricCard } from "@/components/candidate-home/MetricCard";
import { candidateHomeMock } from "@/mocks/candidate-home";
import { useRouter } from "expo-router";
import { styled } from "nativewind";
import { Image, ScrollView, Text, TouchableOpacity, View } from "react-native";
import {
  SafeAreaView as RNSafeAreaView,
  useSafeAreaInsets,
} from "react-native-safe-area-context";

const SafeAreaView = styled(RNSafeAreaView);

const metricPalette = [
  {
    valueKey: "fitScore",
    label: "Overall Fit",
    accent: "bg-blue-100",
    text: "text-blue-600",
    dot: "bg-blue-600",
  },
  {
    valueKey: "cvScore",
    label: "CV Score",
    accent: "bg-green-100",
    text: "text-green-700",
    dot: "bg-green-500",
  },
  {
    valueKey: "assessmentProgress",
    label: "Assessment",
    accent: "bg-orange-100",
    text: "text-orange-700",
    dot: "bg-orange-500",
  },
];

export default function CandidateHomeScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { user, metrics, nextAction, recommendedJobs, recentApplications } =
    candidateHomeMock;

  return (
    <SafeAreaView className="flex-1 bg-white">
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingHorizontal: 12,
          paddingBottom: insets.bottom + 120,
        }}
      >
        <View className="flex-row items-start justify-between pt-4">
          <View className="flex-1 pr-4">
            <Text className="text-[15px] font-medium text-slate-500">
              Good morning 👋
            </Text>
            <Text className="mt-1 text-[32px] font-semibold text-slate-900">
              {user.firstName}
            </Text>
            <Text className="mt-2 text-[15px] leading-6 text-slate-500">
              Let&apos;s find your next opportunity.
            </Text>
          </View>

          <TouchableOpacity onPress={() => router.push("/profile")}>
            <Image
              source={{ uri: user.avatar }}
              className="h-14 w-14 rounded-full"
            />
          </TouchableOpacity>
        </View>

        <ScrollView horizontal className="mt-8 flex-row min-w-full w-full">
          {metricPalette.map((metric, index) => {
            const value = metrics[metric.valueKey as keyof typeof metrics];

            return (
              <View
                key={metric.label}
                className={`flex-1 ${index < metricPalette.length - 1 ? "mr-3" : ""}`}
              >
                <MetricCard
                  value={value}
                  label={metric.label}
                  accent={metric.accent}
                  text={metric.text}
                  dot={metric.dot}
                />
              </View>
            );
          })}
        </ScrollView>

        <View className="mt-6 rounded-3xl bg-blue-100 p-5">
          <Text className="text-[12px] font-semibold uppercase tracking-[0.2em] text-blue-600">
            Continue Assessment
          </Text>
          <Text className="mt-3 text-[20px] font-semibold text-slate-900">
            {nextAction.title}
          </Text>
          <Text className="mt-2 text-[14px] leading-6 text-slate-600">
            {nextAction.description}
          </Text>

          <View className="mt-4 flex-row items-center justify-between">
            <View className="h-2.5 flex-1 rounded-full bg-blue-200">
              <View
                className="h-2.5 rounded-full bg-blue-600"
                style={{ width: `${nextAction.progress}%` }}
              />
            </View>
            <Text className="ml-3 text-[13px] font-semibold text-slate-700">
              {nextAction.progress}%
            </Text>
          </View>

          <TouchableOpacity
            onPress={() => router.push("/assessment/start")}
            className="mt-5 self-start rounded-full bg-blue-600 px-4 py-3"
          >
            <Text className="text-[14px] font-semibold text-white">
              Continue
            </Text>
          </TouchableOpacity>
        </View>

        <View className="mt-8">
          <View className="mb-4 flex-row items-end justify-between">
            <View>
              <Text className="text-[20px] font-semibold text-slate-900">
                Recommended Jobs
              </Text>
              <Text className="mt-1 text-[13px] text-slate-500">
                Based on your profile
              </Text>
            </View>
            <TouchableOpacity
              onPress={() => router.push("/recommendations")}
              className="pb-1"
            >
              <Text className="text-[13px] font-semibold text-blue-600">
                See all
              </Text>
            </TouchableOpacity>
          </View>

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ paddingRight: 8 }}
          >
            {recommendedJobs.map((job) => (
              <TouchableOpacity
                key={job.id}
                onPress={() => router.push(`/job/${job.id}`)}
              >
                <JobCard job={job} />
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        <View className="mt-8">
          <Text className="text-[20px] font-semibold text-slate-900">
            Recent Applications
          </Text>
          <Text className="mt-1 text-[13px] text-slate-500">
            Keep track of your progress
          </Text>

          <View className="mt-4 gap-3">
            {recentApplications.map((application) => (
              <TouchableOpacity
                key={application.id}
                onPress={() => router.push(`/applications/${application.id}`)}
              >
                <ApplicationCard application={application} />
              </TouchableOpacity>
            ))}
          </View>
          <View className="mt-3 flex-row justify-end">
            <TouchableOpacity onPress={() => router.push("/applications")}>
              <Text className="text-[13px] font-semibold text-blue-600">
                See all applications
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
