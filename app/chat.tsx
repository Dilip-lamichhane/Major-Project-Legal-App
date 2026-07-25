// This file has been renamed to avoid routing conflicts.
// Please use the (chat)/chat/index.tsx file for the chat screen.

import React from 'react';
import { View, Text } from 'react-native';
import { Redirect } from 'expo-router';

export default function ChatRedirect() {
  // Redirect to the new chat screen
  return <Redirect href="/(chat)/chat" />;
} 