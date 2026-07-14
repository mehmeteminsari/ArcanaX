import {StyleSheet} from 'react-native';
import {COLORS, SIZES} from '@/styles/theme';

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 24,
    paddingVertical: 32,
  },
  header: {
    alignItems: 'center',
    gap: 8,
  },
  title: {
    color: COLORS.cream,
    textAlign: 'center',
  },
  subtitle: {
    color: COLORS.silverGray,
    textAlign: 'center',
    maxWidth: SIZES.width * 0.8,
  },
  cardArea: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  chatWrapper: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  footer: {
    width: '100%',
    alignItems: 'center',
    minHeight: 60,
  },
});

export const getStyles = () => styles;
