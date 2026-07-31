import {
  getTabBarIconStyle,
  getTabBarItemStyle,
  getTabBarStyle,
  getTabIconColor,
  getTabIconContainerStyle,
} from "@/constants/theme";
import { Tabs } from "expo-router";
import type { ComponentType } from "react";
import { View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { candidateTabs } from "../../../constants/tabs";

type TabIconProps = {
  focused: boolean;
  icon: ComponentType<{ color?: string; size?: number }>;
};

export default function CandidateTabsLayout() {
  const insets = useSafeAreaInsets();

  const TabIcon = ({ focused, icon }: TabIconProps) => {
    const Icon = icon;

    return (
      <View
        className={
          focused
            ? "tab-icon-container tab-icon-container-active"
            : "tab-icon-container tab-icon-container-inactive"
        }
        style={getTabIconContainerStyle(focused)}
      >
        <Icon color={getTabIconColor(focused)} size={24} />
      </View>
    );
  };

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarLabelVisibilityMode: "unlabeled",
        tabBarStyle: getTabBarStyle(insets.bottom),
        tabBarItemStyle: getTabBarItemStyle(),
        tabBarIconStyle: getTabBarIconStyle(),
      }}
    >
      {candidateTabs.map((tab) => (
        <Tabs.Screen
          key={tab.name}
          name={tab.name}
          options={{
            title: tab.title,
            tabBarIcon: ({ focused }) => (
              <TabIcon focused={focused} icon={tab.icon} />
            ),
          }}
        />
      ))}
    </Tabs>
  );
}
