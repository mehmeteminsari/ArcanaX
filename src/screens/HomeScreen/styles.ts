import {StyleSheet} from 'react-native';
import { SIZES} from 'styles/theme';

const styles = StyleSheet.create({
    container: {
      flex: 1,
      flexDirection: 'column',
    },
    ImageBackground: {
      position: 'absolute',
      width: SIZES.width,
      height: SIZES.height,
    },
    flatList: {
      gap: 12,
      paddingHorizontal: (SIZES.width - SIZES.width * 0.7) / 2,
      justifyContent: 'center',
      alignItems: 'center',
    },
    flex: {
      flex: 1,
      backgroundColor: 'transparent',
      alignItems: 'center',
    },
    homeContainer: {
      bottom: SIZES.height / 7,

    },
    tarotButton: {
      width: SIZES.width * 0.6,
    },
  });

export const getStyles = () => styles;
