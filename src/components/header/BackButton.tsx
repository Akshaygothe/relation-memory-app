import React from 'react';
import { Pressable, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useTheme } from '../../theme/ThemeContext';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';

const BackButton = () => {
  const navigation = useNavigation();
  const { theme } = useTheme();

  return (
    <Pressable
      onPress={() => navigation.goBack()}
      hitSlop={12}
      style={styles.container}
    >
      <MaterialIcons
        name="arrow-back"
        size={24}
        color={theme.colors.primaryText}
      />
    </Pressable>
  );
};

export default BackButton;

const styles = StyleSheet.create({
  container: {
    justifyContent: 'center',
    alignItems: 'center',
  },
});