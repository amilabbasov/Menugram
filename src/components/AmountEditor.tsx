import { useState } from 'react';
import { StyleSheet, TextInput, View } from 'react-native';

import {
  commonUnits,
  convert,
  numberText,
  parseNumber,
  type Quantity,
  stepOf,
  type Unit,
  unitName,
} from '@/quantity';
import { useStrings } from '@/settings';
import { radius, space, themed } from '@/theme';

import { Chip } from './Chip';
import { IconButton } from './IconButton';

type Props = { value?: Quantity; onChange: (value?: Quantity) => void };

/** Sets how much to buy. Every change is saved at once. */
export function AmountEditor({ value, onChange }: Props) {
  const styles = useStyles();
  const { t, language } = useStrings();
  const [unit, setUnit] = useState<Unit>(value?.unit ?? 'piece');
  const [text, setText] = useState(value ? numberText(value.value, language) : '');

  const number = parseNumber(text);
  const step = stepOf(unit);

  const change = (next: Quantity) => {
    setUnit(next.unit);
    setText(numberText(next.value, language));
    onChange(next);
  };

  return (
    <View style={styles.editor}>
      <View style={styles.stepper}>
        <IconButton
          icon="remove"
          label={t.less}
          disabled={!number || number <= step}
          onPress={() => number && change({ unit, value: number - step })}
        />
        <TextInput
          value={text}
          onChangeText={(typed) => {
            setText(typed);
            const typedNumber = parseNumber(typed);
            onChange(typedNumber ? { unit, value: typedNumber } : undefined);
          }}
          accessibilityLabel={t.amount}
          placeholder="0"
          placeholderTextColor={styles.placeholder.color}
          keyboardType="decimal-pad"
          selectTextOnFocus
          maxLength={6}
          style={styles.input}
        />
        <IconButton
          icon="add"
          label={t.more}
          onPress={() => change(number ? { unit, value: number + step } : convert(undefined, unit))}
        />
      </View>
      <View style={styles.units}>
        {(commonUnits.includes(unit) ? commonUnits : [unit, ...commonUnits]).map((other) => (
          <Chip
            key={other}
            label={unitName(other, language)}
            selected={other === unit}
            onPress={() => change(convert(number ? { unit, value: number } : undefined, other))}
          />
        ))}
      </View>
    </View>
  );
}

const useStyles = themed(({ colors, text }) =>
  StyleSheet.create({
    editor: { gap: 12, paddingBottom: space.m },
    stepper: {
      flexDirection: 'row',
      alignItems: 'center',
      alignSelf: 'flex-start',
      borderRadius: radius.full,
      backgroundColor: colors.fill,
    },
    input: { ...text.body, lineHeight: undefined, minWidth: 72, height: 48, fontWeight: '600', textAlign: 'center' },
    placeholder: { color: colors.muted },
    units: { flexDirection: 'row', flexWrap: 'wrap', gap: space.s },
  }),
);
