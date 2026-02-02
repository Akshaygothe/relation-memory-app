import { StyleSheet } from 'react-native';

export const createStyles = (theme: any, compact: boolean) =>
  StyleSheet.create({
    container: {
      flex: 1,
      paddingHorizontal: 24,
      paddingTop: compact ? 48 : 72,
    },

    title: {
      fontSize: 22,
      fontWeight: '600',
      color: theme.colors.primaryText,
      marginBottom: compact ? 12 : 16,
    },

    body: {
      fontSize: 15,
      lineHeight: 22,
      color: theme.colors.secondaryText,
      marginBottom: compact ? 10 : 14,
    },

    subtle: {
      fontSize: 14,
      lineHeight: 20,
      color: theme.colors.secondaryText,
      marginTop: compact ? 12 : 18,
    },

    hint: {
      marginTop: compact ? 28 : 36,
      fontSize: 14,
      color: theme.colors.secondaryText,
    },

    hintStrong: {
      fontWeight: '600',
      color: theme.colors.accent,
    },
  });
