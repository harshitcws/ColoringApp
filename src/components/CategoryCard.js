import React from 'react';
import { Text, TouchableOpacity, StyleSheet } from 'react-native';

import Animal from '../assets/svg/animal.svg';
import Bird from '../assets/svg/bird.svg';
import Nature from '../assets/svg/nature.svg';

export default function CategoryCard({ title, svg, onPress }) {
  let Icon = null;
  if (svg === 'animal') Icon = Animal;
  if (svg === 'bird') Icon = Bird;
  if (svg === 'nature') Icon = Nature;

  return (
    <TouchableOpacity style={styles.card} onPress={onPress}>
      <Icon width={60} height={60} />
      <Text style={styles.text}>{title}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    borderRadius: 18,
    padding: 18,
    marginBottom: 16,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    elevation: 4,
  },
  text: {
    fontSize: 18,
    fontWeight: '600',
  },
});
