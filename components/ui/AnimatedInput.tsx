import React, { useState } from 'react';
import {
  View,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Animated,
  ViewStyle,
  Keyboard,
} from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { COLORS } from '../../utils/theme';

interface AnimatedInputProps {
  onSend: (text: string) => void;
  placeholder?: string;
  containerStyle?: ViewStyle;
}

const AnimatedInput: React.FC<AnimatedInputProps> = ({ 
  onSend, 
  placeholder = 'Type a message...', 
  containerStyle 
}) => {
  const [text, setText] = useState('');
  const [inputHeight, setInputHeight] = useState(40);
  
  // Animation value for the send button opacity
  const buttonOpacity = React.useRef(new Animated.Value(0)).current;
  
  const handleTextChange = (value: string) => {
    setText(value);
    
    // Animate button opacity based on text content
    Animated.timing(buttonOpacity, {
      toValue: value.trim().length > 0 ? 1 : 0,
      duration: 200,
      useNativeDriver: true,
    }).start();
  };
  
  const handleSend = () => {
    if (text.trim().length === 0) return;
    
    onSend(text);
    setText('');
    Keyboard.dismiss();
    
    // Reset button opacity
    Animated.timing(buttonOpacity, {
      toValue: 0,
      duration: 200,
      useNativeDriver: true,
    }).start();
  };
  
  const handleContentSizeChange = (event: any) => {
    const { height } = event.nativeEvent.contentSize;
    const newHeight = Math.min(Math.max(40, height), 100);
    setInputHeight(newHeight);
  };
  
  return (
    <View style={[styles.container, containerStyle]}>
      <View style={styles.inputContainer}>
        <TextInput
          style={[styles.input, { height: inputHeight }]}
          placeholder={placeholder}
          value={text}
          onChangeText={handleTextChange}
          multiline
          maxLength={500}
          onContentSizeChange={handleContentSizeChange}
          placeholderTextColor="#888"
        />
        <Animated.View style={{ opacity: buttonOpacity }}>
          <TouchableOpacity 
            style={styles.sendButton} 
            onPress={handleSend}
            activeOpacity={0.7}
          >
            <MaterialCommunityIcons name="send" size={24} color={COLORS.primary} />
          </TouchableOpacity>
        </Animated.View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 15,
    paddingVertical: 10,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    backgroundColor: '#F5F5F5',
    borderRadius: 25,
    paddingHorizontal: 15,
    paddingVertical: 5,
  },
  input: {
    flex: 1,
    fontSize: 16,
    maxHeight: 100,
    paddingTop: 10,
    paddingRight: 10,
    paddingBottom: 10,
  },
  sendButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default AnimatedInput; 