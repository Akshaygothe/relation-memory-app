import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { useTheme } from '../../theme/ThemeContext';
import { styles } from './InteractionItem.styles';
import { Interaction } from '../../models/Interaction';

type InteractionItemProps = {
  interaction: Interaction;
  onPress: (id: string) => void;
};

const getDaysAgo = (date: Date) => {
  const diffMs = Date.now() - date.getTime();
  return Math.floor(diffMs / (1000 * 60 * 60 * 24));
};

const InteractionItem: React.FC<InteractionItemProps> = ({
  interaction,
  onPress,
}) => {
  const { theme } = useTheme();

  const interactionDate = new Date(interaction.createdAt);
  const createdAt = new Date(interaction.createdAt);

  const interactedDaysAgo = getDaysAgo(interactionDate);
  const addedDaysAgo = getDaysAgo(createdAt);

  return (
    <TouchableOpacity
      activeOpacity={0.85}
      onPress={() => onPress(interaction.id)}
      style={[
        styles.container,
        {
          backgroundColor: theme.colors.surface,
          borderColor: theme.colors.border,
          padding: theme.spacing.md,
          marginBottom: theme.spacing.sm,
        },
      ]}
    >
      <Text
        style={[
          theme.typography.body,
          styles.content,
          { color: theme.colors.primaryText },
        ]}
        numberOfLines={3}
      >
        {interaction.note}
      </Text>

      <View style={styles.metaRow}>
        <Text
          style={[
            theme.typography.caption,
            { color: theme.colors.secondaryText },
          ]}
        >
          Interacted {interactedDaysAgo} day{interactedDaysAgo !== 1 ? 's' : ''} ago
        </Text>

        <Text
          style={[
            theme.typography.caption,
            {
              color: theme.colors.secondaryText,
              marginLeft: theme.spacing.sm,
            },
          ]}
        >
          · Added {addedDaysAgo} day{addedDaysAgo !== 1 ? 's' : ''} ago
        </Text>
      </View>
    </TouchableOpacity>
  );
};

export default InteractionItem;
