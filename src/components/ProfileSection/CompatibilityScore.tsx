import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const CompatibilityScore = ({ name, score }:any) => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Your Compatibility Score With {name} Is</Text>
      <View style={styles.progressBarContainer}>
        <View style={[styles.progressBar, { width: `${score}%` }]} />
      </View>
      <Text style={styles.score}>{score}%</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: '#f9f9f9',
    borderRadius: 10,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 5,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 10,
  },
  progressBarContainer: {
    width: '100%',
    height: 10,
    backgroundColor: '#e0e0e0',
    borderRadius: 5,
    overflow: 'hidden',
    marginBottom: 10,
  },
  progressBar: {
    height: '100%',
    backgroundColor: '#8a2be2', // Customize color as needed
  },
  score: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#8a2be2', // Match the color with the progress bar
  },
});

export default CompatibilityScore;
