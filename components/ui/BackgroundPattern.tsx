import React from 'react';
import { View, StyleSheet } from 'react-native';
import { COLORS } from '../../utils/theme';

interface BackgroundPatternProps {
  type?: 'dots' | 'lines' | 'grid';
  color?: string;
  size?: number;
  opacity?: number;
  style?: object;
}

export default function BackgroundPattern({ 
  type = 'dots', 
  color = COLORS.primary, 
  size = 8, 
  opacity = 0.1,
  style = {}
}: BackgroundPatternProps) {
  // Generate grid of dots
  const renderDots = () => {
    const dots = [];
    const count = 20; // Number of dots
    const spacing = size * 4; // Space between dots
    
    for (let i = 0; i < count; i++) {
      for (let j = 0; j < count; j++) {
        dots.push(
          <View
            key={`dot-${i}-${j}`}
            style={[
              styles.dot,
              {
                backgroundColor: color,
                opacity: opacity,
                width: size,
                height: size,
                borderRadius: size / 2,
                left: j * spacing,
                top: i * spacing,
              }
            ]}
          />
        );
      }
    }
    
    return dots;
  };
  
  // Generate diagonal lines
  const renderLines = () => {
    const lines = [];
    const count = 10; // Number of lines
    const spacing = size * 10; // Space between lines
    
    for (let i = 0; i < count; i++) {
      lines.push(
        <View
          key={`line-${i}`}
          style={[
            styles.line,
            {
              backgroundColor: color,
              opacity: opacity,
              height: 1,
              transform: [
                { rotate: '45deg' },
                { translateX: i * spacing - 150 }
              ],
            }
          ]}
        />
      );
    }
    
    return lines;
  };
  
  // Generate grid pattern
  const renderGrid = () => {
    const lines = [];
    const count = 10; // Number of lines in each direction
    const spacing = size * 6; // Space between lines
    
    // Horizontal lines
    for (let i = 0; i < count; i++) {
      lines.push(
        <View
          key={`h-line-${i}`}
          style={[
            styles.gridLine,
            {
              backgroundColor: color,
              opacity: opacity,
              height: 1,
              top: i * spacing,
            }
          ]}
        />
      );
    }
    
    // Vertical lines
    for (let i = 0; i < count; i++) {
      lines.push(
        <View
          key={`v-line-${i}`}
          style={[
            styles.gridLine,
            {
              backgroundColor: color,
              opacity: opacity,
              width: 1,
              left: i * spacing,
            }
          ]}
        />
      );
    }
    
    return lines;
  };
  
  let patternElements;
  switch (type) {
    case 'dots':
      patternElements = renderDots();
      break;
    case 'lines':
      patternElements = renderLines();
      break;
    case 'grid':
      patternElements = renderGrid();
      break;
    default:
      patternElements = renderDots();
  }
  
  return (
    <View style={[styles.container, style]}>
      {patternElements}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    width: '100%',
    height: '100%',
    overflow: 'hidden',
  },
  dot: {
    position: 'absolute',
  },
  line: {
    position: 'absolute',
    width: '200%', // Make sure line extends beyond container
  },
  gridLine: {
    position: 'absolute',
    width: '100%',
    height: '100%',
  }
}); 