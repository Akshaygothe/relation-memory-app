import React from 'react';
import { View, Text, useWindowDimensions } from 'react-native';
import { useTheme } from '../../theme/ThemeContext';
import { createStyles } from './InteractionsEmptyState.styles';

const InteractionsEmptyState = () => {
  const { theme } = useTheme();
  const { height } = useWindowDimensions();

  const compact = height < 640;
  const styles = createStyles(theme, compact);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        No interactions yet
      </Text>

      <Text style={styles.body}>
        An interaction is a short note about a real conversation or meeting you
        had with this person.
      </Text>

      <Text style={styles.body}>
        You usually add one interaction per day. If you open it again today,
        you’ll continue updating the same entry.
      </Text>

      <Text style={styles.subtle}>
        Over time, these daily notes help you notice how often you truly connect.
      </Text>

      <Text style={styles.hint}>
        Tap <Text style={styles.hintStrong}>+</Text> to add today’s interaction
      </Text>
    </View>
  );
};

export default InteractionsEmptyState;
