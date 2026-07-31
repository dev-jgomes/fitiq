import type { Job } from "@/types/shared/job";
import { Image, Text, View } from "react-native";

type JobCardProps = {
  job: Job;
};

export function JobCard({ job }: JobCardProps) {
  return (
    <View className="mr-3 w-72 rounded-[22px] border border-slate-200 bg-white p-4">
      <View className="flex-row items-center justify-between">
        <Image
          source={{ uri: job.company.logo }}
          className="h-10 w-10 rounded-full"
        />
        <View className="rounded-full bg-blue-100 px-3 py-1">
          <Text className="text-[12px] font-semibold text-blue-600">
            {job.matchScore}%
          </Text>
        </View>
      </View>

      <Text className="mt-4 text-[12px] font-medium uppercase tracking-[0.2em] text-slate-400">
        {job.company.name}
      </Text>
      <Text className="mt-2 text-[16px] font-semibold text-slate-900">
        {job.title}
      </Text>
      <Text className="mt-1 text-[13px] text-slate-500">{job.location}</Text>

      <View className="mt-4 border-t border-slate-200 pt-3">
        <Text className="text-[13px] font-medium text-slate-700">
          {job.salary}
        </Text>
      </View>
    </View>
  );
}
