import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, Pressable } from 'react-native';
import { BottomSheet } from '../../components/BottomSheet';
import { useTheme } from '../../theme/ThemeContext';
import { styles } from './AddPersonModal.styles';

interface AddPersonModalProps {
  visible: boolean;
  onClose: () => void;
  onSave: (person: {
    nickname: string;
    name?: string;
  }) => void;
}

const AddPersonModal = ({ visible, onClose, onSave }: AddPersonModalProps) => {
  const { theme } = useTheme();

  const [nickname, setNickname] = useState('');
  const [name, setName] = useState('');

  // Reset when modal closes
  useEffect(() => {
    if (!visible) {
      setNickname('');
      setName('');
    }
  }, [visible]);

  const isValid = nickname.trim().length > 0;

  const handleSave = () => {
    if (!isValid) return;

    onSave({
      nickname: nickname.trim(),
      name: name.trim() || undefined,
    });

    onClose();
  };

  return (
    <BottomSheet visible={visible} onClose={onClose} height="content">
      <View style={styles.container}>
        <Text style={[styles.title, { color: theme.colors.primaryText }]}>
          Add a person
        </Text>

        <Text style={[styles.label, { color: theme.colors.secondaryText }]}>
          Nickname *
        </Text>
        <TextInput
          value={nickname}
          onChangeText={setNickname}
          placeholder="How you remember them"
          placeholderTextColor={theme.colors.secondaryText}
          style={[
            styles.input,
            {
              color: theme.colors.primaryText,
              borderColor: theme.colors.border,
            },
          ]}
          autoFocus
        />

        <Text style={[styles.label, { color: theme.colors.secondaryText }]}>
          Name (optional)
        </Text>
        <TextInput
          value={name}
          onChangeText={setName}
          placeholder="Full or real name"
          placeholderTextColor={theme.colors.secondaryText}
          style={[
            styles.input,
            {
              color: theme.colors.primaryText,
              borderColor: theme.colors.border,
            },
          ]}
        />

        <View style={styles.actions}>
          <Pressable onPress={onClose}>
            <Text style={{ color: theme.colors.secondaryText }}>
              Cancel
            </Text>
          </Pressable>

          <Pressable
            onPress={handleSave}
            disabled={!isValid}
            style={[
              styles.saveButton,
              {
                backgroundColor: isValid
                  ? theme.colors.accent
                  : theme.colors.border,
              },
            ]}
          >
            <Text style={styles.saveText}>
              Save
            </Text>
          </Pressable>
        </View>
      </View>
    </BottomSheet>
  );
};

export default AddPersonModal;
