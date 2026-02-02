import React from 'react';
import { Text, View } from 'react-native';
import { useTheme } from '../theme/ThemeContext';

type Props = {
  status: 'idle' | 'saving' | 'saved';
};

const InteractionSaveStatus: React.FC<Props> = ({ status }) => {
  const { theme } = useTheme();

  if (status === 'idle') return null;

  return (
    <View>
      <Text
        style={[
          theme.typography.caption,
          {
            color:
              status === 'saved'
                ? theme.colors.secondaryText
                : theme.colors.accent,
          },
        ]}
      >
        {status === 'saving' ? 'Saving…' : 'Saved'}
      </Text>
    </View>
  );
};

export default InteractionSaveStatus;
