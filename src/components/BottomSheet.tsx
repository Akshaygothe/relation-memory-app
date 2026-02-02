import React, { useEffect, useRef, useState } from 'react';
import {
  Animated,
  Modal,
  Pressable,
  View,
  Dimensions,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { useTheme } from '../theme/ThemeContext';
import { styles } from './BottomSheet.styles';

const SCREEN_HEIGHT = Dimensions.get('window').height;

interface BottomSheetProps {
  visible: boolean;
  onClose: () => void;
  height?: number | 'content';
  children: React.ReactNode;
}

export const BottomSheet: React.FC<BottomSheetProps> = ({
  visible,
  onClose,
  height = 260,
  children,
}) => {
  const theme = useTheme();

  const translateY = useRef(new Animated.Value(SCREEN_HEIGHT)).current;
  const backdropOpacity = useRef(new Animated.Value(0)).current;

  const [contentHeight, setContentHeight] = useState<number>(0);

  const resolvedHeight =
    height === 'content'
      ? Math.min(contentHeight, SCREEN_HEIGHT * 0.9)
      : height;

  useEffect(() => {
    const toValue = visible ? 0 : resolvedHeight || SCREEN_HEIGHT;

    Animated.parallel([
      Animated.timing(translateY, {
        toValue,
        duration: visible ? 260 : 220,
        useNativeDriver: true,
      }),
      Animated.timing(backdropOpacity, {
        toValue: visible ? 1 : 0,
        duration: 200,
        useNativeDriver: true,
      }),
    ]).start();

  }, [visible, resolvedHeight, translateY, backdropOpacity]);

  return (
    <Modal
      transparent
      visible={visible}
      animationType="none"
      onRequestClose={onClose}
    >
      {/* Backdrop */}
      <Pressable style={styles.backdropPressable} onPress={onClose}>
        <Animated.View
          style={[
            styles.backdrop,
            {
              opacity: backdropOpacity,
            },
          ]}
        />
      </Pressable>

      {/* Sheet */}
      <Animated.View
        style={[
          styles.sheet,
          {
            backgroundColor: theme.theme.colors.surface,
            height: height === 'content' ? undefined : resolvedHeight,
            transform: [{ translateY }],
          },
        ]}
      >
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        >
          {/* Handle */}
          <View
            style={[
              styles.handle,
              { backgroundColor: theme.theme.colors.border },
            ]}
          />

          <View
            onLayout={(e) => {
              if (height === 'content') {
                setContentHeight(e.nativeEvent.layout.height);
              }
            }}
          >
            {children}
          </View>
        </KeyboardAvoidingView>
      </Animated.View>
    </Modal>
  );
};
