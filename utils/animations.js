import { Animated } from 'react-native';

// Predefined animation for staggered card entries (React Native compatible)
export const staggerCardsAnimation = (animation, delay = 100) => {
  Animated.sequence([
    Animated.delay(delay),
    Animated.parallel([
      Animated.timing(animation.opacity, {
        toValue: 1,
        duration: 500,
        useNativeDriver: true,
      }),
      Animated.timing(animation.translateY, {
        toValue: 0,
        duration: 500,
        useNativeDriver: true,
      }),
      Animated.timing(animation.scale, {
        toValue: 1,
        duration: 500,
        useNativeDriver: true,
      }),
    ]),
  ]).start();
};

// Predefined animation for button press effect (React Native compatible)
export const buttonPressAnimation = (scaleAnim) => {
  Animated.sequence([
    Animated.timing(scaleAnim, {
      toValue: 0.95,
      duration: 150,
      useNativeDriver: true,
    }),
    Animated.timing(scaleAnim, {
      toValue: 1,
      duration: 150,
      useNativeDriver: true,
    }),
  ]).start();
};

// Predefined animation for message bubble entry (React Native compatible)
export const messageBubbleAnimation = (opacityAnim, translateAnim, isUser = false) => {
  Animated.parallel([
    Animated.timing(opacityAnim, {
      toValue: 1,
      duration: 400,
      useNativeDriver: true,
    }),
    Animated.timing(translateAnim, {
      toValue: 0,
      duration: 400,
      useNativeDriver: true,
    }),
  ]).start();
};

// Predefined animation for loading indicator (React Native compatible)
export const loadingIndicatorAnimation = (scaleAnim, opacityAnim) => {
  Animated.loop(
    Animated.sequence([
      Animated.parallel([
        Animated.timing(scaleAnim, {
          toValue: 1.2,
          duration: 400,
          useNativeDriver: true,
        }),
        Animated.timing(opacityAnim, {
          toValue: 1,
          duration: 400,
          useNativeDriver: true,
        }),
      ]),
      Animated.parallel([
        Animated.timing(scaleAnim, {
          toValue: 1,
          duration: 400,
          useNativeDriver: true,
        }),
        Animated.timing(opacityAnim, {
          toValue: 0.5,
          duration: 400,
          useNativeDriver: true,
        }),
      ]),
    ])
  ).start();
};

// Predefined animation for error shake effect (React Native compatible)
export const shakeAnimation = (translateX) => {
  Animated.sequence([
    Animated.timing(translateX, { toValue: -10, duration: 100, useNativeDriver: true }),
    Animated.timing(translateX, { toValue: 10, duration: 100, useNativeDriver: true }),
    Animated.timing(translateX, { toValue: -10, duration: 100, useNativeDriver: true }),
    Animated.timing(translateX, { toValue: 10, duration: 100, useNativeDriver: true }),
    Animated.timing(translateX, { toValue: -5, duration: 100, useNativeDriver: true }),
    Animated.timing(translateX, { toValue: 5, duration: 100, useNativeDriver: true }),
    Animated.timing(translateX, { toValue: 0, duration: 100, useNativeDriver: true }),
  ]).start();
}; 