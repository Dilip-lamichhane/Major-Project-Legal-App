import React, { useState } from 'react';
import { TouchableOpacity, View, Text, StyleSheet, Alert, Animated } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { COLORS } from '../../utils/theme';

interface PanicButtonProps {
  onPress: () => void;
}

const PanicButton: React.FC<PanicButtonProps> = ({ onPress }) => {
  const [isPressed, setIsPressed] = useState(false);
  const [pressTime, setPressTime] = useState(0);
  
  const pulseAnim = React.useRef(new Animated.Value(1)).current;
  const holdProgress = React.useRef(new Animated.Value(0)).current;
  
  // Pulse animation
  const startPulse = () => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, {
          toValue: 1.1,
          duration: 500,
          useNativeDriver: true,
        }),
        Animated.timing(pulseAnim, {
          toValue: 1,
          duration: 500,
          useNativeDriver: true,
        }),
      ])
    ).start();
  };
  
  const stopPulse = () => {
    pulseAnim.stopAnimation();
    Animated.timing(pulseAnim, {
      toValue: 1,
      duration: 100,
      useNativeDriver: true,
    }).start();
  };
  
  // Hold progress animation
  const startHoldProgress = () => {
    holdProgress.setValue(0);
    Animated.timing(holdProgress, {
      toValue: 1,
      duration: 2000, // Hold for 2 seconds to activate
      useNativeDriver: false,
    }).start(({ finished }) => {
      if (finished && isPressed) {
        handleActivate();
      }
    });
  };
  
  const stopHoldProgress = () => {
    holdProgress.stopAnimation();
    Animated.timing(holdProgress, {
      toValue: 0,
      duration: 200,
      useNativeDriver: false,
    }).start();
  };
  
  const handlePressIn = () => {
    setIsPressed(true);
    setPressTime(Date.now());
    startPulse();
    startHoldProgress();
  };
  
  const handlePressOut = () => {
    setIsPressed(false);
    setPressTime(0);
    stopPulse();
    stopHoldProgress();
  };
  
  const handleActivate = () => {
    Alert.alert(
      "Clear Conversation",
      "Are you sure you want to clear this conversation?",
      [
        {
          text: "Cancel",
          style: "cancel"
        },
        {
          text: "Clear",
          style: "destructive",
          onPress: onPress
        }
      ]
    );
  };
  
  const progressWidth = holdProgress.interpolate({
    inputRange: [0, 1],
    outputRange: ['0%', '100%']
  });
  
  return (
    <TouchableOpacity
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      activeOpacity={0.9}
    >
      <Animated.View 
        style={[
          styles.container,
          { transform: [{ scale: pulseAnim }] }
        ]}
      >
        <MaterialCommunityIcons name="trash-can-outline" size={20} color="#FFFFFF" />
        <Text style={styles.text}>Clear</Text>
        <View style={styles.progressContainer}>
          <Animated.View 
            style={[
              styles.progressBar,
              { width: progressWidth }
            ]} 
          />
        </View>
      </Animated.View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#FF3B30',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 3,
    elevation: 3,
  },
  text: {
    color: '#FFFFFF',
    fontWeight: '600',
    fontSize: 14,
    marginLeft: 8,
  },
  progressContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 3,
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
    overflow: 'hidden',
  },
  progressBar: {
    height: '100%',
    backgroundColor: '#FFFFFF',
  },
});

export default PanicButton; 