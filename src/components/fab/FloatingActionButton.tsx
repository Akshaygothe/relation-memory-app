import React from 'react';
import { Pressable, View } from 'react-native';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import { useTheme } from '../../theme/ThemeContext';
import { styles } from './FloatingActionButton.styles';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

interface FloatingActionButtonProps {
  onPress: () => void;
  icon?: string;
  iconSize?: number;
}

const FloatingActionButton = ({
  onPress,
  icon = 'add',
  iconSize = 28,
}: FloatingActionButtonProps) => {
  const insets = useSafeAreaInsets();
  const { theme } = useTheme();

  return (
    <View pointerEvents="box-none" style={[styles.wrapper, { bottom: insets.bottom + 16 }]}>
      <Pressable
        onPress={onPress}
        style={[
          styles.button,
          { backgroundColor: theme.colors.accent },
        ]}
        android_ripple={{ color: 'rgba(255,255,255,0.2)', radius: 28 }}
      >
        <MaterialIcons
          name={icon}
          size={iconSize}
          color="#fff"
        />
      </Pressable>
    </View>
  );
};

export default FloatingActionButton;
