import * as Haptics from 'expo-haptics';
import { LinearGradient } from 'expo-linear-gradient';
import React, { useEffect, useRef, useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import Animated, { FadeIn, useAnimatedStyle, useSharedValue, withSequence, withSpring } from 'react-native-reanimated';
import { GameConfig } from '../../../types/games';
import { TapTimingBar } from './TapTimingBar';

interface TapTimingGameProps {
  config: GameConfig;
  onLevelComplete: () => void;
  onGameOver: (score: number) => void;
}

const AnimatedTouchableOpacity = Animated.createAnimatedComponent(TouchableOpacity);

export const TapTimingGame: React.FC<TapTimingGameProps> = ({
  config,
  onLevelComplete,
  onGameOver,
}) => {
  const [barPosition, setBarPosition] = useState(0);
  const [direction, setDirection] = useState(1); // 1 for right, -1 for left
  const [score, setScore] = useState(0);
  const [isGameActive, setIsGameActive] = useState(true);
  const animationFrameRef = useRef<number | null>(null);
  const lastTimeRef = useRef<number>(Date.now());
  const buttonScale = useSharedValue(1);
  const levelScale = useSharedValue(1);

  const barWidth = 8; // percentage of track width
  const greenZoneStart = (1 - config.greenZoneSize) / 2;
  const greenZoneEnd = greenZoneStart + config.greenZoneSize;

  useEffect(() => {
    if (!isGameActive) return;

    const animate = () => {
      const now = Date.now();
      const deltaTime = (now - lastTimeRef.current) / 1000; // Convert to seconds
      lastTimeRef.current = now;

      setBarPosition((prev) => {
        const newPosition = prev + direction * config.speed * deltaTime;

        // Reverse direction at boundaries
        if (newPosition <= 0) {
          setDirection(1);
          return 0;
        }
        if (newPosition >= 1 - barWidth / 100) {
          setDirection(-1);
          return 1 - barWidth / 100;
        }

        return newPosition;
      });

      animationFrameRef.current = requestAnimationFrame(animate);
    };

    animationFrameRef.current = requestAnimationFrame(animate);

    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, [direction, config.speed, isGameActive]);

  useEffect(() => {
    levelScale.value = withSequence(
      withSpring(1.2, { damping: 8 }),
      withSpring(1, { damping: 8 })
    );
  }, [config.level, levelScale]);

  const buttonAnimatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: buttonScale.value }],
  }));

  const levelAnimatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: levelScale.value }],
  }));

  const handleTap = () => {
    if (!isGameActive) return;

    buttonScale.value = withSequence(
      withSpring(0.95, { damping: 10 }),
      withSpring(1, { damping: 10 })
    );

    const barCenter = barPosition + barWidth / 200; // Center of the bar
    const isInGreenZone = barCenter >= greenZoneStart && barCenter <= greenZoneEnd;

    if (isInGreenZone) {
      // Success!
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      setScore((prev) => prev + 1);
      onLevelComplete();
    } else {
      // Game over
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
      setIsGameActive(false);
      onGameOver(score);
    }
  };

  return (
    <LinearGradient
      colors={['#0f0c29', '#302b63', '#24243e']}
      style={styles.container}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
    >
      <View style={styles.header}>
        <Animated.View style={levelAnimatedStyle}>
          <View style={styles.levelBadge}>
            <Text style={styles.levelLabel}>LEVEL</Text>
            <Text style={styles.levelText}>{config.level}</Text>
          </View>
        </Animated.View>
        <View style={styles.scoreBadge}>
          <Text style={styles.scoreLabel}>SCORE</Text>
          <Text style={styles.scoreText}>{score}</Text>
        </View>
      </View>

      <View style={styles.gameArea}>
        <Animated.View entering={FadeIn.duration(400)}>
          <Text style={styles.instructionText}>
            Tap when the bar hits the green zone!
          </Text>
        </Animated.View>
        <TapTimingBar
          barPosition={barPosition}
          greenZoneStart={greenZoneStart}
          greenZoneEnd={greenZoneEnd}
          barWidth={barWidth}
        />
      </View>

      <AnimatedTouchableOpacity
        style={[styles.tapButton, buttonAnimatedStyle, !isGameActive && styles.tapButtonDisabled]}
        onPress={handleTap}
        disabled={!isGameActive}
        activeOpacity={0.9}
      >
        <LinearGradient
          colors={isGameActive ? ['#6366f1', '#8b5cf6', '#a855f7'] : ['#666', '#555']}
          style={styles.tapButtonGradient}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
        >
          <Text style={styles.tapButtonText}>TAP</Text>
          <View style={styles.tapButtonGlow} />
        </LinearGradient>
      </AnimatedTouchableOpacity>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 60,
    paddingBottom: 40,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 24,
    marginBottom: 40,
  },
  levelBadge: {
    backgroundColor: 'rgba(99, 102, 241, 0.2)',
    borderRadius: 16,
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderWidth: 1,
    borderColor: 'rgba(99, 102, 241, 0.3)',
    alignItems: 'center',
    minWidth: 100,
  },
  levelLabel: {
    color: 'rgba(255, 255, 255, 0.7)',
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 1.5,
    marginBottom: 4,
  },
  levelText: {
    color: '#ffffff',
    fontSize: 28,
    fontWeight: '800',
    letterSpacing: -0.5,
  },
  scoreBadge: {
    backgroundColor: 'rgba(139, 92, 246, 0.2)',
    borderRadius: 16,
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderWidth: 1,
    borderColor: 'rgba(139, 92, 246, 0.3)',
    alignItems: 'center',
    minWidth: 100,
  },
  scoreLabel: {
    color: 'rgba(255, 255, 255, 0.7)',
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 1.5,
    marginBottom: 4,
  },
  scoreText: {
    color: '#ffffff',
    fontSize: 24,
    fontWeight: '700',
    letterSpacing: -0.5,
  },
  gameArea: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: 24,
  },
  instructionText: {
    color: '#ffffff',
    fontSize: 20,
    textAlign: 'center',
    marginBottom: 48,
    fontWeight: '600',
    letterSpacing: 0.3,
    textShadowColor: 'rgba(0, 0, 0, 0.3)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 4,
  },
  tapButton: {
    marginHorizontal: 24,
    borderRadius: 20,
    overflow: 'hidden',
    shadowColor: '#6366f1',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.5,
    shadowRadius: 16,
    elevation: 12,
  },
  tapButtonGradient: {
    paddingVertical: 24,
    paddingHorizontal: 40,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  tapButtonDisabled: {
    shadowOpacity: 0,
  },
  tapButtonText: {
    color: '#ffffff',
    fontSize: 28,
    fontWeight: '800',
    letterSpacing: 3,
    textShadowColor: 'rgba(0, 0, 0, 0.2)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 4,
  },
  tapButtonGlow: {
    position: 'absolute',
    top: -50,
    left: -50,
    width: 200,
    height: 200,
    borderRadius: 100,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    opacity: 0.5,
  },
});
