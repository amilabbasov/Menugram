import Ionicons from '@expo/vector-icons/Ionicons';
import { StyleSheet, TextInput, View } from 'react-native';

import { colors, radius, space } from '@/theme';

type Props = { value: string; onChangeText: (value: string) => void; placeholder: string };

export function SearchInput(props: Props) {
  return (
    <View style={styles.box}>
      <Ionicons name="search" size={20} color={colors.muted} />
      <TextInput
        {...props}
        accessibilityLabel={props.placeholder}
        autoCorrect={false}
        clearButtonMode="while-editing"
        placeholderTextColor={colors.muted}
        returnKeyType="search"
        style={styles.input}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  box: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.s,
    paddingHorizontal: space.m,
    borderRadius: radius.full,
    backgroundColor: colors.fill,
  },
  input: { flex: 1, minHeight: 50, color: colors.text, fontSize: 17 },
});
