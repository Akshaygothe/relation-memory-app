import React from 'react';
import { View, Text } from 'react-native';
import { useTheme } from '../../theme/ThemeContext';
import { styles } from './AppHeader.styles';

interface AppHeaderProps {
  title: string;
  left?: React.ReactNode;
  right?: React.ReactNode;
}

const AppHeader = ({ title, left, right }: AppHeaderProps) => {
  const { theme } = useTheme();

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: theme.colors.surface,
          borderBottomColor: theme.colors.border,
        },
      ]}
    >
      <View style={styles.leftGroup}>
        {left}
        <Text
          style={[
            styles.title,
            { color: theme.colors.primaryText },
          ]}
          numberOfLines={1}
        >
          {title}
        </Text>
      </View>

      <View style={styles.rightGroup}>
        {right}
      </View>
    </View>
  );
};

export default AppHeader;
