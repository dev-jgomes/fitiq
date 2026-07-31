import { Tabs } from "expo-router";
import type { ComponentType } from "react";
import { View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { recruiterTabs } from "../../../constants/tabs";
import {
  colors,
  getTabBarIconStyle,
  getTabBarItemStyle,
  getTabBarStyle,
  getTabIconColor,
  getTabIconContainerStyle,
} from "../../../constants/theme";

type TabIconProps = {
  focused: boolean;
  icon: ComponentType<{ color?: string; size?: number }>;
};

export default function RecruiterTabsLayout() {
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
        tabBarLabelVisibilityMode: "labeled",
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.dark,
        tabBarStyle: {
          ...getTabBarStyle(insets.bottom),
          borderTopWidth: 0,
          elevation: 0,
        },
        tabBarItemStyle: getTabBarItemStyle(),
        tabBarIconStyle: getTabBarIconStyle(),
      }}
    >
      {recruiterTabs.map((tab) => (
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
