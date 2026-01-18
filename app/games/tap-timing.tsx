import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import React, { useState } from 'react';
import { Alert, StyleSheet, Text, View } from 'react-native';
import { TapTimingGame } from '../../components/games/tap-timing/TapTimingGame';
import { GameConfig } from '../../types/games';

const INITIAL_SPEED = 0.35; // units per second (slower start)
const INITIAL_GREEN_ZONE = 0.45; // 45% of the track (larger starting zone)
const SPEED_INCREASE = 0.06; // speed increase per level (slower progression)
const GREEN_ZONE_DECREASE = 0.015; // green zone decrease per level (slower shrinking)
const MIN_GREEN_ZONE = 0.08; // minimum green zone size (8% - allows more levels)

export default function TapTimingScreen() {
  const [currentLevel, setCurrentLevel] = useState(1);
  const [gameConfig, setGameConfig] = useState<GameConfig>({
    level: 1,
    speed: INITIAL_SPEED,
    greenZoneSize: INITIAL_GREEN_ZONE,
  });
  const [isPlaying, setIsPlaying] = useState(true);

  const calculateNextLevelConfig = (level: number): GameConfig => {
    const speed = INITIAL_SPEED + (level - 1) * SPEED_INCREASE;
    const greenZoneSize = Math.max(
      MIN_GREEN_ZONE,
      INITIAL_GREEN_ZONE - (level - 1) * GREEN_ZONE_DECREASE
    );

    return {
      level,
      speed,
      greenZoneSize,
    };
  };

  const handleLevelComplete = () => {
    const nextLevel = currentLevel + 1;
    const nextConfig = calculateNextLevelConfig(nextLevel);
    setCurrentLevel(nextLevel);
    setGameConfig(nextConfig);
  };

  const handleGameOver = (score: number) => {
    setIsPlaying(false);
    Alert.alert(
      'Game Over!',
      `You reached level ${currentLevel} with a score of ${score}!`,
      [
        {
          text: 'Play Again',
          onPress: () => {
            setCurrentLevel(1);
            setGameConfig(calculateNextLevelConfig(1));
            setIsPlaying(true);
          },
        },
        {
          text: 'Back to Menu',
          onPress: () => router.back(),
          style: 'cancel',
        },
      ]
    );
  };

  if (!isPlaying) {
    return (
      <LinearGradient
        colors={['#0f0c29', '#302b63', '#24243e']}
        style={styles.container}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      >
        <Text style={styles.waitingText}>Game Over</Text>
      </LinearGradient>
    );
  }

  return (
    <View style={styles.container}>
      <TapTimingGame
        config={gameConfig}
        onLevelComplete={handleLevelComplete}
        onGameOver={handleGameOver}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  waitingText: {
    color: '#ffffff',
    fontSize: 28,
    textAlign: 'center',
    marginTop: 200,
    fontWeight: '700',
    letterSpacing: 1,
  },
});
