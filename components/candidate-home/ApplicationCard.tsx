import type { RecentApplication } from "@/types/candidate/home";
import { Text, View } from "react-native";

type ApplicationCardProps = {
  application: RecentApplication;
};

const statusStyles: Record<string, string> = {
  Applied: "bg-sky-100 text-sky-700",
  Reviewing: "bg-violet-100 text-violet-700",
  Interview: "bg-green-100 text-green-700",
};

export function ApplicationCard({ application }: ApplicationCardProps) {
  const badgeStyle =
    statusStyles[application.status] ?? "bg-slate-100 text-slate-600";
  const [background, textColor] = badgeStyle.split(" ");

  return (
    <View className="rounded-[20px] border border-slate-200 bg-white p-4">
      <View className="flex-row items-start justify-between">
        <View className="flex-1 pr-3">
          <Text className="text-[15px] font-semibold text-slate-900">
            {application.company}
          </Text>
          <Text className="mt-1 text-[14px] text-slate-500">
            {application.role}
          </Text>
        </View>

        <View className={`rounded-full px-3 py-1 ${background}`}>
          <Text className={`text-[12px] font-semibold ${textColor}`}>
            {application.status}
          </Text>
        </View>
      </View>
    </View>
  );
}
