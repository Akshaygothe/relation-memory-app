import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { useTheme } from '../theme/ThemeContext';
import { styles } from './ThemeToggle.styles';

const ThemeToggle = () => {
  const { mode, setMode, theme } = useTheme();

  const options: Array<'system' | 'light' | 'dark'> = ['system', 'light', 'dark'];

  return (
    <View style={[styles.row, { marginTop: theme.spacing.lg }]}>
      {options.map(option => {
        const isActive = mode === option;

        return (
          <TouchableOpacity
            key={option}
            onPress={() => setMode(option)}
            style={[styles.buttonBase, {
              paddingVertical: theme.spacing.sm,
              paddingHorizontal: theme.spacing.md,
              marginRight: theme.spacing.sm,
              borderColor: theme.colors.border,
              backgroundColor: isActive ? theme.colors.accent : 'transparent',
            },
            ]}
          >
            <Text
              style={[
                theme.typography.caption,
                {
                  color: isActive
                    ? theme.colors.surface
                    : theme.colors.primaryText,
                },
              ]}
            >
              {option.toUpperCase()}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
};

export default ThemeToggle;
