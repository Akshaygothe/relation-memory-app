import React from 'react';
import { View, Text, Pressable } from 'react-native';
import { BottomSheet } from './BottomSheet';
import { useTheme } from '../theme/ThemeContext';
import { styles } from './IntensitySheet.styles';

type Intensity = 'low' | 'medium' | 'high';

interface Props {
  visible: boolean;
  value: Intensity;
  onSelect: (v: Intensity) => void;
  onClose: () => void;
}

export const IntensitySheet: React.FC<Props> = ({
  visible,
  value,
  onSelect,
  onClose,
}) => {
  const theme = useTheme();

  const getOptionStyle = (active: boolean) => [
    styles.option,
    active && styles.optionActive,
    { borderColor: theme.theme.colors.border },
  ];

  const getTextStyle = (active: boolean) => [
    theme.theme.typography.body,
    active && styles.optionTextActive,
  ];

  const renderOption = (label: Intensity) => {
    const active = value === label;
    return (
      <Pressable
        key={label}
        onPress={() => {
          onSelect(label);
          onClose();
        }}
        style={getOptionStyle(active)}
      >
        <Text
          style={getTextStyle(active)}
        >
          {label.toUpperCase()}
        </Text>
      </Pressable>
    );
  };

  return (
    <BottomSheet visible={visible} onClose={onClose} height={240}>
      <View style={styles.content}>
        {(['low', 'medium', 'high'] as Intensity[]).map(renderOption)}
      </View>
    </BottomSheet>
  );
};
