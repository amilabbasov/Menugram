import { StyleSheet, TextInput, View } from 'react-native';

import { radius, space, themed, useTheme } from '@/theme';

import { Icon } from './Icon';

type Props = { value: string; onChangeText: (value: string) => void; placeholder: string };

export function SearchInput(props: Props) {
  const styles = useStyles();
  const { colors } = useTheme();
  return (
    <View style={styles.box}>
      <Icon name="search" size={20} color={colors.muted} />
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

const useStyles = themed(({ colors }) =>
  StyleSheet.create({
    box: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: space.s,
      paddingHorizontal: space.m,
      borderRadius: radius.full,
      backgroundColor: colors.fill,
    },
    input: { flex: 1, minHeight: 50, color: colors.text, fontSize: 17 },
  }),
);
