import React from 'react';
import { Text, TouchableOpacity } from 'react-native';
import { useTheme } from '../theme/ThemeContext';


type Props = {
  intensity: 'low' | 'medium' | 'high';
  onPress: () => void;
};

const InteractionIntensityHeader: React.FC<Props> = ({
  intensity,
  onPress,
}) => {
  const { theme } = useTheme();
  console.log("Intensity: ", intensity);

  return (
    <TouchableOpacity onPress={onPress}>
      <Text
        style={[
          theme.typography.caption,
          {
            color:
              intensity === 'high'
                ? theme.colors.accent
                : theme.colors.secondaryText,
          },
        ]}
      >
        {intensity.toUpperCase()} ▾
      </Text>
    </TouchableOpacity>
  );
};

export default InteractionIntensityHeader;
