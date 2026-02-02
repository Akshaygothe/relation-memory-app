import React from 'react';
import { View, Text, useWindowDimensions } from 'react-native';
import { useTheme } from '../../theme/ThemeContext';
import { createStyles } from './EmptyState.styles';

const EmptyState = () => {
  const { theme } = useTheme();
  const { height } = useWindowDimensions();

  // Slightly tighter layout on very small screens
  const isCompact = height < 640;

  const styles = createStyles(theme, isCompact);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        No people yet
      </Text>

      <Text style={styles.body}>
        This is a private space to remember the people in your life and how
        often you truly connect with them.
      </Text>

      <Text style={styles.body}>
        Each time you meet or talk to someone—face to face or on a call—add a
        note here. Over time, you’ll see who you’re staying in touch with and
        who might need a little attention.
      </Text>

      <Text style={styles.subtle}>
        Small, consistent interactions build strong relationships. This app
        helps you notice the gaps—before they grow too wide.
      </Text>

      <Text style={styles.hint}>
        Tap <Text style={styles.hintStrong}>+</Text> to add your first person
      </Text>
    </View>
  );
};

export default EmptyState;
