import React from 'react';
import { View, Text, Pressable } from 'react-native';
import { useTheme } from '../../theme/ThemeContext';
import { styles } from './PersonCard.styles';
import { Person } from '../../models/Person';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';

type PersonCardProps = {
  person: Person;
  onPress: () => void;
  onAddInteraction: () => void;
};

const PersonCard: React.FC<PersonCardProps> = ({
  person,
  onPress,
  onAddInteraction,
}) => {
  const { theme } = useTheme();

  const formatLastInteraction = (timestamp?: number) => {
    if (!timestamp) return 'No interactions yet';

    const diffMs = Date.now() - timestamp;
    const days = Math.floor(diffMs / (1000 * 60 * 60 * 24));

    if (days === 0) return 'Interacted today';
    if (days === 1) return 'Interacted yesterday';

    return `Interacted ${days} days ago`;
  };

  return (
    <Pressable
      onPress={onPress}
      style={[
        styles.card,
        {
          backgroundColor: theme.colors.surface,
        },
      ]}
    >
      <View style={styles.content}>
        <Text
          style={[
            styles.nickname,
            { color: theme.colors.primaryText },
          ]}
        >
          {person.nickname}
        </Text>

        {person.name ? (
          <Text
            style={[
              styles.name,
              { color: theme.colors.secondaryText },
            ]}
          >
            {person.name}
          </Text>
        ) : null}

        <Text
          style={[
            styles.meta,
            { color: theme.colors.secondaryText },
          ]}
        >
          {formatLastInteraction(person.lastInteractionAt)}
        </Text>
      </View>

      {/* Add Interaction Button */}
      <Pressable
        onPress={onAddInteraction}
        hitSlop={12}
        style={[
          styles.addButton,
          { borderColor: theme.colors.border },
        ]}
      >
        <MaterialIcons
          name="edit-note"
          size={22}
          color={theme.colors.accent}
        />
      </Pressable>
    </Pressable>
  );
};

export default PersonCard;
