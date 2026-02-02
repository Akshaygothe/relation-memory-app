import { StyleSheet } from 'react-native';

export const createStyles = (theme: any, compact: boolean) =>
  StyleSheet.create({
    container: {
      flex: 1,
      paddingHorizontal: 24,
      paddingTop: compact ? 48 : 72,
    },

    title: {
      ...theme.typography.title,
      color: theme.colors.primaryText,
      marginBottom: compact ? 12 : 16,
    },

    body: {
      ...theme.typography.body,
      color: theme.colors.secondaryText,
      marginBottom: compact ? 12 : 16,
      lineHeight: 22,
    },

    subtle: {
      ...theme.typography.caption,
      color: theme.colors.secondaryText,
      marginTop: compact ? 12 : 20,
    },

    hint: {
      ...theme.typography.caption,
      marginTop: compact ? 24 : 36,
      color: theme.colors.secondaryText,
    },

    hintStrong: {
      fontWeight: '600',
      color: theme.colors.accent,
    },
  });
