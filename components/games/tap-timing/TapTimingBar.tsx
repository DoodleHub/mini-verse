import { LinearGradient } from 'expo-linear-gradient';
import React from 'react';
import { StyleSheet, View } from 'react-native';

interface TapTimingBarProps {
  barPosition: number; // 0 to 1, representing position along the track
  greenZoneStart: number; // 0 to 1, start of green zone
  greenZoneEnd: number; // 0 to 1, end of green zone 
  barWidth: number; // width of the moving bar as percentage
}

export const TapTimingBar: React.FC<TapTimingBarProps> = ({
  barPosition,
  greenZoneStart,
  greenZoneEnd,
  barWidth,
}) => {
  return (
    <View style={styles.container}>
      {/* Track background */}
      <View style={styles.track}>
        {/* Red zones */}
        <LinearGradient
          colors={['rgba(239, 68, 68, 0.4)', 'rgba(220, 38, 38, 0.3)']}
          style={[
            styles.zone,
            {
              width: `${greenZoneStart * 100}%`,
            },
          ]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
        />
        <LinearGradient
          colors={['rgba(220, 38, 38, 0.3)', 'rgba(239, 68, 68, 0.4)']}
          style={[
            styles.zone,
            {
              position: 'absolute',
              right: 0,
              width: `${(1 - greenZoneEnd) * 100}%`,
            },
          ]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
        />
        
        {/* Green zone */}
        <LinearGradient
          colors={['rgba(34, 197, 94, 0.6)', 'rgba(22, 163, 74, 0.7)', 'rgba(34, 197, 94, 0.6)']}
          style={[
            styles.zone,
            styles.greenZone,
            {
              position: 'absolute',
              left: `${greenZoneStart * 100}%`,
              width: `${(greenZoneEnd - greenZoneStart) * 100}%`,
            },
          ]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
        >
          <View style={styles.greenZoneGlow} />
        </LinearGradient>
        
        {/* Moving bar */}
        <LinearGradient
          colors={['#ffffff', '#f0f0f0', '#ffffff']}
          style={[
            styles.movingBar,
            {
              left: `${Math.max(0, Math.min(100 - barWidth, barPosition * 100))}%`,
              width: `${barWidth}%`,
            },
          ]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
        >
          <View style={styles.barInnerGlow} />
        </LinearGradient>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
  },
  track: {
    height: 80,
    backgroundColor: 'rgba(0, 0, 0, 0.3)',
    borderRadius: 16,
    position: 'relative',
    overflow: 'hidden',
    borderWidth: 2,
    borderColor: 'rgba(255, 255, 255, 0.1)',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 8,
    elevation: 8,
  },
  zone: {
    height: '100%',
    position: 'absolute',
    top: 0,
  },
  greenZone: {
    borderLeftWidth: 2,
    borderRightWidth: 2,
    borderColor: 'rgba(34, 197, 94, 0.8)',
  },
  greenZoneGlow: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(34, 197, 94, 0.2)',
    shadowColor: '#22c55e',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.8,
    shadowRadius: 20,
  },
  movingBar: {
    height: '100%',
    borderRadius: 8,
    position: 'absolute',
    top: 0,
    shadowColor: '#ffffff',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.6,
    shadowRadius: 12,
    elevation: 10,
    borderWidth: 2,
    borderColor: 'rgba(255, 255, 255, 0.3)',
  },
  barInnerGlow: {
    position: 'absolute',
    top: '20%',
    left: '10%',
    right: '10%',
    height: '60%',
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
    borderRadius: 4,
  },
});
