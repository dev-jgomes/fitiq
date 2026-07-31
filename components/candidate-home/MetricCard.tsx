import { Text, View } from "react-native";

type MetricCardProps = {
  value: number | string;
  label: string;
  accent: string;
  text: string;
  dot: string;
};

export function MetricCard({
  value,
  label,
  accent,
  text,
  dot,
}: MetricCardProps) {
  const displayValue = typeof value === "number" ? `${value}%` : value;

  return (
    <View className={`rounded-[20px] ${accent} p-4`}>
      <View className={`mb-3 h-2.5 w-2.5 rounded-full ${dot}`} />
      <Text className={`text-[22px] font-semibold ${text}`}>
        {displayValue}
      </Text>
      <Text className="mt-1 text-[13px] font-medium text-slate-700">
        {label}
      </Text>
    </View>
  );
}
