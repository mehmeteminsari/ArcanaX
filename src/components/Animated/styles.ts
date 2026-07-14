import {StyleSheet} from 'react-native';

const styles = StyleSheet.create({
    checked: {
      width:'100%',
      height: '100%',
    },
    loading: {
      width:'100%',
      height: '100%',
      tintColor: 'red',
    },
  });

export const getStyles = () => styles;
