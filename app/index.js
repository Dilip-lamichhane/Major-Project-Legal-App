import React from "react";
import { View, Text, SafeAreaView, StyleSheet } from "react-native";
import { Stack, Redirect } from "expo-router";
import CategoryList from "../components/categories/CategoryList";
import SettingsButton from "../components/ui/SettingsButton";
import { COLORS } from "../utils/theme";

// Default export must be a React component
export default function HomeScreen() {
  // Redirect to the (tabs) route since that's our main interface
  return <Redirect href="/(tabs)" />;
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.white,
  },
  header: {
    padding: 16,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1E3A8A',
  },
  subtitle: {
    fontSize: 16,
    color: '#64748B',
    marginTop: 4,
    marginBottom: 16,
  },
}); 