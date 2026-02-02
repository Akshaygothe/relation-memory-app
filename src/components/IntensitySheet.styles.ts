import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  content: {
    paddingHorizontal: 16,
    gap: 12,
  },
  option: {
    paddingVertical: 14,
    borderRadius: 10,
    borderWidth: 1,
    alignItems: 'center',
    backgroundColor: 'transparent',
  },
  optionActive: {
    backgroundColor: '#4F46E5', // will be overridden by theme via composition if needed
  },
  optionTextActive: {
    color: '#FFFFFF',
  },
});
