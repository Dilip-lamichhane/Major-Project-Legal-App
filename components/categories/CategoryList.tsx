import React, { useRef, useEffect } from 'react';
import { View, FlatList, StyleSheet, Animated } from 'react-native';
import { useRouter } from 'expo-router';
import { CATEGORIES } from '../../utils/categoryData';
import CategoryCard from './CategoryCard';

export default function CategoryList() {
  const router = useRouter();
  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.stagger(100, 
      CATEGORIES.map((_, index) => 
        Animated.spring(fadeAnim, {
          toValue: 1,
          useNativeDriver: true,
          delay: index * 100,
          friction: 8,
          tension: 40,
        })
      )
    ).start();
  }, []);

  const renderItem = ({ item, index }) => {
    return (
      <Animated.View style={{ opacity: fadeAnim }}>
        <CategoryCard
          title={item.title}
          description={item.description}
          icon={item.icon}
          gradient={item.gradient}
          onPress={() => router.push(`/chat/${item.id}`)}
        />
      </Animated.View>
    );
  };

  return (
    <FlatList
      data={CATEGORIES}
      renderItem={renderItem}
      keyExtractor={(item) => item.id}
      contentContainerStyle={styles.container}
      showsVerticalScrollIndicator={false}
    />
  );
}

const styles = StyleSheet.create({
  container: {
    paddingTop: 8,
    paddingBottom: 24,
  },
}); 