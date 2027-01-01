import { router } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Button } from '@/components/Button';
import { Icon } from '@/components/Icon';
import { useSettings, useStrings } from '@/settings';
import { languageNames, languages } from '@/strings';
import { space, themed, useTheme } from '@/theme';

export default function SettingsScreen() {
  const styles = useStyles();
  const { t } = useStrings();
  const { choices, change } = useSettings();

  return (
    <SafeAreaView edges={['bottom']} style={styles.screen}>
      <ScrollView contentContainerStyle={styles.content}>
        <Choice
          title={t.language}
          value={choices.language}
          options={[
            { label: t.system },
            ...languages.map((value) => ({ label: languageNames[value], value })),
          ]}
          onChange={(language) => change({ language })}
        />
        <Choice
          title={t.appearance}
          value={choices.scheme}
          options={[
            { label: t.system },
            { label: t.light, value: 'light' },
            { label: t.dark, value: 'dark' },
          ]}
          onChange={(scheme) => change({ scheme })}
        />
      </ScrollView>
      <View style={styles.footer}>
        <Button label={t.close} onPress={() => router.back()} />
      </View>
    </SafeAreaView>
  );
}

type ChoiceProps<T> = {
  title: string;
  value?: T;
  options: { label: string; value?: T }[];
  onChange: (value?: T) => void;
};

function Choice<T extends string>({ title, value, options, onChange }: ChoiceProps<T>) {
  const styles = useStyles();
  const { colors } = useTheme();
  return (
    <View accessibilityRole="radiogroup">
      <Text accessibilityRole="header" style={styles.title}>
        {title}
      </Text>
      {options.map((option) => {
        const checked = option.value === value;
        return (
          <Pressable
            key={option.label}
            accessibilityRole="radio"
            accessibilityState={{ checked }}
            onPress={() => onChange(option.value)}
            style={({ pressed }) => [styles.row, pressed && styles.pressed]}>
            <Text style={styles.label}>{option.label}</Text>
            {checked && <Icon name="checkmark" size={24} color={colors.tint} />}
          </Pressable>
        );
      })}
    </View>
  );
}

const useStyles = themed(({ colors, text }) =>
  StyleSheet.create({
    screen: { flex: 1 },
    content: { paddingHorizontal: space.m, paddingBottom: space.l },
    title: { ...text.heading, marginTop: space.l, marginBottom: space.xs },
    row: {
      minHeight: 52,
      flexDirection: 'row',
      alignItems: 'center',
      borderBottomWidth: StyleSheet.hairlineWidth,
      borderColor: colors.line,
    },
    pressed: { opacity: 0.5 },
    label: { ...text.body, flex: 1 },
    footer: { padding: space.m, paddingBottom: space.s },
  }),
);
