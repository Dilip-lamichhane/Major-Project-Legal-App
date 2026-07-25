import { Animated } from 'react-native';

export const buttonPressAnimation = (value: Animated.Value) => {
  Animated.sequence([
    Animated.timing(value, {
      toValue: 0.95,
      duration: 100,
      useNativeDriver: true,
    }),
    Animated.timing(value, {
      toValue: 1,
      duration: 100,
      useNativeDriver: true,
    }),
  ]).start();
};

export const shakeAnimation = (value: Animated.Value) => {
  Animated.sequence([
    Animated.timing(value, {
      toValue: -10,
      duration: 100,
      useNativeDriver: true,
    }),
    Animated.timing(value, {
      toValue: 10,
      duration: 100,
      useNativeDriver: true,
    }),
    Animated.timing(value, {
      toValue: -10,
      duration: 100,
      useNativeDriver: true,
    }),
    Animated.timing(value, {
      toValue: 0,
      duration: 100,
      useNativeDriver: true,
    }),
  ]).start();
};

export const messageBubbleAnimation = (value: Animated.Value) => {
  Animated.spring(value, {
    toValue: 1,
    useNativeDriver: true,
    friction: 8,
    tension: 40,
  }).start();
}; 