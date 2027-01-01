import { StyleSheet, TextInput } from 'react-native';

import { colors, radius, space } from '@/theme';

type Props = { value: string; onChangeText: (value: string) => void; placeholder: string };

export function SearchInput(props: Props) {
  return (
    <TextInput
      {...props}
      accessibilityLabel={props.placeholder}
      autoCorrect={false}
      clearButtonMode="while-editing"
      placeholderTextColor={colors.muted}
      returnKeyType="search"
      style={styles.input}
    />
  );
}

const styles = StyleSheet.create({
  input: {
    minHeight: 48,
    paddingHorizontal: space.m,
    borderRadius: radius,
    backgroundColor: colors.fill,
    color: colors.text,
    fontSize: 17,
  },
});
