export const colors = {
  primary: "#2563EB",
  primarySoft: "#DBEAFE",

  success: "#22C55E",
  warning: "#F59E0B",
  danger: "#EF4444",

  surface: "#FFFFFF",
  surfaceMuted: "#F8FAFC",

  dark: "#0F172A",
} as const;

export const Colors = {
  ...colors,
  light: "#FFFFFF",
  dark: "#0F172A",
} as const;

export const Fonts = {
  body: "Inter",
  heading: "Inter",
  mono: "System",
} as const;

export const spacing = {
  0: 0,
  1: 4,
  2: 8,
  3: 12,
  4: 16,
  5: 20,
  6: 24,
  8: 32,
  10: 40,
  12: 48,
} as const;

export const radius = {
  full: 999,
} as const;

export const tabStyles = {
  height: 70,
  iconSize: 24,
  iconPaddingVertical: 16,
  marginHorizontal: spacing[2],
  borderRadius: radius.full,
  borderTopWidth: 0,
  elevation: 0,
} as const;

export const tabIconStyles = {
  containerSize: 48,
  iconSize: tabStyles.iconSize,
  activeBackgroundColor: colors.primarySoft,
  inactiveBackgroundColor: colors.surface,
  activeIconColor: colors.primary,
  inactiveIconColor: colors.dark,
} as const;

export const getTabBarStyle = (insetsBottom: number) => ({
  position: "absolute" as const,
  bottom: Math.max(insetsBottom, spacing[2]),
  backgroundColor: colors.surface,
  height: tabStyles.height,
  marginHorizontal: tabStyles.marginHorizontal,
  borderRadius: tabStyles.borderRadius,
  borderTopWidth: tabStyles.borderTopWidth,
  elevation: tabStyles.elevation,
});

export const getTabBarItemStyle = () => ({
  paddingVertical: tabStyles.iconPaddingVertical,
});

export const getTabBarIconStyle = () => ({
  width: tabStyles.iconSize,
  height: tabStyles.iconSize,
  alignItems: "center" as const,
});

export const getTabIconContainerStyle = (focused: boolean) => ({
  width: tabIconStyles.containerSize,
  height: tabIconStyles.containerSize,
  borderRadius: radius.full,
  alignItems: "center" as const,
  justifyContent: "center" as const,
  backgroundColor: focused
    ? tabIconStyles.activeBackgroundColor
    : tabIconStyles.inactiveBackgroundColor,
});

export const getTabIconColor = (focused: boolean) =>
  focused ? tabIconStyles.activeIconColor : tabIconStyles.inactiveIconColor;

export const theme = {
  colors,
  spacing,
  radius,
  tabStyles,
  tabIconStyles,
} as const;
