import { LinearGradient } from 'expo-linear-gradient';
import { RelativePathString, router } from 'expo-router';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import Animated, { FadeIn, FadeInDown } from 'react-native-reanimated';
import { GameMetadata } from '../types/games';

// Game registry - add new games here
const GAMES: GameMetadata[] = [
  {
    id: 'tap-timing',
    name: 'Tap Timing',
    description: 'Tap when the bar hits the green zone! Speed increases and the green zone shrinks with each level.',
    route: 'games/tap-timing',
  },
  // Future games can be added here:
  // {
  //   id: 'memory-match',
  //   name: 'Memory Match',
  //   description: 'Match pairs of cards in this memory game.',
  //   route: '/games/memory-match',
  // },
];

const AnimatedTouchableOpacity = Animated.createAnimatedComponent(TouchableOpacity);

export default function Index() {
  const handleGamePress = (game: GameMetadata) => {
    router.push(game.route as RelativePathString);
  };

  return (
    <LinearGradient
      colors={['#0f0c29', '#302b63', '#24243e']}
      style={styles.container}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
    >
      <Animated.View entering={FadeIn.duration(600)} style={styles.header}>
        <Text style={styles.title}>Mini Verse</Text>
        <View style={styles.titleUnderline} />
        <Text style={styles.subtitle}>Choose your adventure</Text>
      </Animated.View>

      <ScrollView
        style={styles.gamesList}
        contentContainerStyle={styles.gamesListContent}
        showsVerticalScrollIndicator={false}
      >
        {GAMES.map((game, index) => (
          <AnimatedTouchableOpacity
            key={game.id}
            entering={FadeInDown.delay(index * 100).springify()}
            style={styles.gameCard}
            onPress={() => handleGamePress(game)}
            activeOpacity={0.85}
          >
            <LinearGradient
              colors={['rgba(255, 255, 255, 0.1)', 'rgba(255, 255, 255, 0.05)']}
              style={styles.gameCardGradient}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
            >
              <View style={styles.gameCardContent}>
                <View style={styles.gameHeader}>
                  <View style={styles.gameIcon}>
                    <Text style={styles.gameIconText}>🎮</Text>
                  </View>
                  <Text style={styles.gameName}>{game.name}</Text>
                </View>
                <Text style={styles.gameDescription}>{game.description}</Text>
              </View>
              <View style={styles.arrowContainer}>
                <View style={styles.arrowCircle}>
                  <Text style={styles.arrow}>→</Text>
                </View>
              </View>
            </LinearGradient>
          </AnimatedTouchableOpacity>
        ))}
      </ScrollView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 80,
  },
  header: {
    paddingHorizontal: 24,
    paddingBottom: 40,
    alignItems: 'center',
  },
  title: {
    fontSize: 48,
    fontWeight: '800',
    color: '#ffffff',
    marginBottom: 12,
    letterSpacing: -1,
    textShadowColor: 'rgba(0, 0, 0, 0.3)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 8,
  },
  titleUnderline: {
    width: 60,
    height: 4,
    backgroundColor: '#6366f1',
    borderRadius: 2,
    marginBottom: 16,
  },
  subtitle: {
    fontSize: 18,
    color: 'rgba(255, 255, 255, 0.7)',
    fontWeight: '500',
    letterSpacing: 0.5,
  },
  gamesList: {
    flex: 1,
  },
  gamesListContent: {
    paddingHorizontal: 24,
    paddingBottom: 40,
  },
  gameCard: {
    borderRadius: 20,
    marginBottom: 20,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 16,
    elevation: 8,
  },
  gameCardGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 24,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  gameCardContent: {
    flex: 1,
  },
  gameHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  gameIcon: {
    width: 48,
    height: 48,
    borderRadius: 12,
    backgroundColor: 'rgba(99, 102, 241, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  gameIconText: {
    fontSize: 24,
  },
  gameName: {
    fontSize: 24,
    fontWeight: '700',
    color: '#ffffff',
    letterSpacing: -0.5,
  },
  gameDescription: {
    fontSize: 15,
    color: 'rgba(255, 255, 255, 0.7)',
    lineHeight: 22,
    fontWeight: '400',
  },
  arrowContainer: {
    marginLeft: 16,
  },
  arrowCircle: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: 'rgba(99, 102, 241, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(99, 102, 241, 0.3)',
  },
  arrow: {
    fontSize: 20,
    color: '#818cf8',
    fontWeight: 'bold',
  },
});
