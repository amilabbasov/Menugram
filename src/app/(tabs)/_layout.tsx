import { NativeTabs } from 'expo-router/native-tabs';

import { useStrings } from '@/settings';
import { useTheme } from '@/theme';

export default function TabsLayout() {
  const { colors } = useTheme();
  const { t } = useStrings();
  return (
    <NativeTabs
      backgroundColor={colors.background}
      disableTransparentOnScrollEdge
      indicatorColor={colors.fill}
      minimizeBehavior="onScrollDown"
      tintColor={colors.tint}>
      <NativeTabs.Trigger name="index" contentStyle={{ backgroundColor: colors.background }}>
        <NativeTabs.Trigger.Label>{t.today}</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon sf="fork.knife" md="restaurant" />
      </NativeTabs.Trigger>
      <NativeTabs.Trigger name="recipes" contentStyle={{ backgroundColor: colors.background }}>
        <NativeTabs.Trigger.Label>{t.recipes}</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon sf={{ default: 'book', selected: 'book.fill' }} md="menu_book" />
      </NativeTabs.Trigger>
      <NativeTabs.Trigger name="history" contentStyle={{ backgroundColor: colors.background }}>
        <NativeTabs.Trigger.Label>{t.history}</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon sf={{ default: 'clock', selected: 'clock.fill' }} md="history" />
      </NativeTabs.Trigger>
    </NativeTabs>
  );
}
