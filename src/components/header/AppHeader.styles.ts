import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: {
    height: 56,
    // minHeight: 56,
    // paddingVertical: 12,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    borderBottomWidth: StyleSheet.hairlineWidth,
  },

  leftGroup: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12, // intentional tight spacing
  },

  title: {
    fontSize: 18,
    fontWeight: '600',
    letterSpacing: 0.2,
  },

  rightGroup: {
    minWidth: 48,
    flexDirection: 'row', // ✅ KEY FIX
    alignItems: 'center',
    justifyContent: 'flex-end',
    gap: 12,
  },
});
