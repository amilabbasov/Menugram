import { Platform } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { space } from './theme';

/** Space above a tab's content. iOS adds the status bar height to scroll views by itself. */
export function useTabPadding() {
  const { top } = useSafeAreaInsets();
  return { paddingTop: space.m + (Platform.OS === 'ios' ? 0 : top) };
}
