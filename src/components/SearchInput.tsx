import { StyleSheet, TextInput, View } from 'react-native';

import { useStrings } from '@/settings';
import { radius, space, themed, useTheme } from '@/theme';

import { Icon } from './Icon';
import { IconButton } from './IconButton';

type Props = {
  value: string;
  onChangeText: (value: string) => void;
  placeholder: string;
  autoFocus?: boolean;
};

export function SearchInput(props: Props) {
  const styles = useStyles();
  const { colors } = useTheme();
  const { t } = useStrings();
  return (
    <View style={styles.box}>
      <Icon name="search" size={20} color={colors.muted} />
      <TextInput
        {...props}
        accessibilityLabel={props.placeholder}
        autoCorrect={false}
        placeholderTextColor={colors.muted}
        returnKeyType="search"
        style={styles.input}
      />
      {props.value !== '' && (
        <IconButton icon="close" label={t.clear} onPress={() => props.onChangeText('')} />
      )}
    </View>
  );
}

const useStyles = themed(({ colors }) =>
  StyleSheet.create({
    box: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: space.s,
      paddingLeft: space.m,
      borderRadius: radius.full,
      backgroundColor: colors.fill,
    },
    input: { flex: 1, minHeight: 50, color: colors.text, fontSize: 17 },
  }),
);
