import React from 'react';
import { ActivityIndicator, View, StyleSheet } from 'react-native';
import { COLORS } from '../../utils/theme';

interface LoadingAnimationProps {
  size?: 'small' | 'medium' | 'large';
  style?: object;
}

const LoadingAnimation: React.FC<LoadingAnimationProps> = ({
  size = 'medium',
  style = {},
}) => {
  // Map our size props to ActivityIndicator sizes
  const indicatorSize = size === 'small' ? 'small' : 'large';

  return (
    <View style={[styles.container, style]}>
      <ActivityIndicator size={indicatorSize} color={COLORS.primary} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export default LoadingAnimation; 