import React, { useEffect } from 'react';
import { View, StyleSheet } from 'react-native';
import Animated, { 
  useSharedValue, 
  useAnimatedStyle, 
  withRepeat, 
  withTiming, 
  withSequence,
  withDelay
} from 'react-native-reanimated';

export const Logo = () => {
  const blinkValue = useSharedValue(1);
  const smileScale = useSharedValue(1);
  const rotationValue = useSharedValue(0);

  useEffect(() => {
    // Blinking animation
    blinkValue.value = withRepeat(
      withSequence(
        withTiming(0, { duration: 150 }),
        withTiming(1, { duration: 150 }),
        withDelay(3000, withTiming(1))
      ),
      -1,
      false
    );

    // Subtle smile pulse
    smileScale.value = withRepeat(
      withSequence(
        withTiming(1.1, { duration: 1000 }),
        withTiming(1, { duration: 1000 })
      ),
      -1,
      true
    );

    // Eye line rotation: 0 to 90 degrees every second
    rotationValue.value = withRepeat(
      withSequence(
        withTiming(90, { duration: 1000 }),
        withTiming(0, { duration: 1000 })
      ),
      -1,
      false
    );
  }, []);

  const eyeStyle = useAnimatedStyle(() => ({
    transform: [{ scaleY: blinkValue.value }],
  }));

  const smileStyle = useAnimatedStyle(() => ({
    transform: [{ scale: smileScale.value }],
  }));

  const lineStyle = useAnimatedStyle(() => ({
    transform: [{ rotate: `${rotationValue.value}deg` }],
  }));

  return (
    <View style={styles.container}>
      <View style={styles.face}>
        <View style={styles.eyesContainer}>
          <View style={styles.eyeWrapper}>
            <Animated.View style={[styles.eye, eyeStyle]} />
            <Animated.View style={[styles.eyeLine, lineStyle]} />
          </View>
          <View style={styles.eyeWrapper}>
            <Animated.View style={[styles.eye, eyeStyle]} />
            <Animated.View style={[styles.eyeLine, lineStyle]} />
          </View>
        </View>
        <Animated.View style={[styles.smile, smileStyle]} />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: 20,
  },
  face: {
    width: 220,
    height: 220,
    backgroundColor: 'transparent',
    alignItems: 'center',
    justifyContent: 'center',
  },
  eyesContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: 170,
    marginBottom: 20,
  },
  eyeWrapper: {
    width: 70,
    height: 70,
    backgroundColor: 'white',
    borderRadius: 35,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  eye: {
    width: '100%',
    height: '100%',
    backgroundColor: 'white',
  },
  eyeLine: {
    position: 'absolute',
    width: 4,
    height: '100%',
    backgroundColor: '#000',
    left: '50%',
    marginLeft: -2,
  },
  smile: {
    width: 100,
    height: 55,
    borderWidth: 20,
    borderColor: 'white',
    borderTopWidth: 0,
    borderBottomLeftRadius: 50,
    borderBottomRightRadius: 50,
    marginTop: -10,
  },
});
