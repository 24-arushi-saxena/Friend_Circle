import React from 'react';
import { StyleSheet, View, Text, ScrollView, TouchableOpacity, SafeAreaView, StatusBar } from 'react-native';
import Animated, { FadeInUp, FadeInDown } from 'react-native-reanimated';
import { Mail, Smartphone } from 'lucide-react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Logo } from '../../../components/voice/Logo/Logo';
import { LoginButton } from '../../../components/common/Button/LoginButton';

const GoogleIcon = (props: any) => (
  <View style={styles.googleIconContainer}>
    {/* Simple SVG-like representation for Google G for demo purposes */}
    <Text style={{ fontWeight: 'bold', color: '#4285F4', fontSize: 18 }}>G</Text>
  </View>
);

export const LoginScreen = () => {
  const insets = useSafeAreaInsets();

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" translucent backgroundColor="transparent" />
      
      {/* Top Dark Section */}
      <View style={styles.topSection}>
        {/* Decorative Circles from Reference Image */}
        <View style={[styles.decorCircle, styles.decorCircleLeft]} />
        <View style={[styles.decorCircle, styles.decorCircleRight]} />
        
        <Animated.View entering={FadeInDown.delay(200).duration(800)}>
          <Logo />
        </Animated.View>
      </View>

      {/* Bottom White Section */}
      <View style={styles.bottomSection}>
        <View style={[styles.fixedContent, { paddingBottom: Math.max(insets.bottom, 20) }]}>
          <Animated.View 
            entering={FadeInUp.delay(400).duration(800)} 
            style={styles.textContainer}
          >
            <Text style={styles.title}>Friend Circle</Text>
            <Text style={styles.subtitle}>Connect With New Friends</Text>
            <Text style={styles.welcome}>Welcome</Text>
          </Animated.View>

          <Animated.View 
            entering={FadeInUp.delay(600).duration(800)} 
            style={styles.buttonContainer}
          >
            <LoginButton 
              label="Sign in with Google" 
              icon={GoogleIcon} 
              onPress={() => console.log('Google login')} 
            />
            <LoginButton 
              label="Sign in with Email" 
              icon={Mail} 
              onPress={() => console.log('Email login')} 
            />
            <LoginButton 
              label="Sign in with Mobile No" 
              icon={Smartphone} 
              onPress={() => console.log('Mobile login')} 
            />
          </Animated.View>

          <Animated.View 
            entering={FadeInUp.delay(800).duration(800)}
            style={styles.footer}
          >
            <Text style={styles.footerText}>
              When you logged in . It means you are agreeing to our
            </Text>
            <View style={styles.policyRow}>
              <TouchableOpacity onPress={() => console.log('Terms')}>
                <Text style={styles.link}>Terms of service</Text>
              </TouchableOpacity>
              <Text style={styles.footerText}> & </Text>
              <TouchableOpacity onPress={() => console.log('Privacy')}>
                <Text style={styles.link}>Privacy Policy</Text>
              </TouchableOpacity>
            </View>
          </Animated.View>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1A1A1A',
  },
  topSection: {
    flex: 0.38,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#1E1E1E',
    overflow: 'hidden',
  },
  decorCircle: {
    position: 'absolute',
    backgroundColor: '#2A2A2A',
    borderRadius: 100,
  },
  decorCircleLeft: {
    width: 100,
    height: 100,
    top: -40,
    left: -30,
  },
  decorCircleRight: {
    width: 150,
    height: 150,
    top: -60,
    right: -40,
  },
  bottomSection: {
    flex: 0.62,
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 60,
    borderTopRightRadius: 60,
    elevation: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -5 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
  },
  fixedContent: {
    flex: 1,
    paddingHorizontal: 30,
    paddingTop: 30,
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  textContainer: {
    alignItems: 'center',
  },
  title: {
    fontSize: 28,
    lineHeight: 34,
    fontWeight: '900',
    color: '#000',
    marginBottom: 2,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    fontWeight: '400',
    marginBottom: 10,
    textAlign: 'center',
  },
  welcome: {
    fontSize: 40,
    lineHeight: 48,
    fontWeight: '800',
    color: '#000',
    textAlign: 'center',
  },
  buttonContainer: {
    width: '100%',
    gap: 12,
  },
  googleIconContainer: {
    width: 24,
    height: 24,
    justifyContent: 'center',
    alignItems: 'center',
  },
  footer: {
    alignItems: 'center',
  },
  footerText: {
    textAlign: 'center',
    color: '#555',
    fontSize: 14,
    lineHeight: 20,
  },
  policyRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  link: {
    fontWeight: '700',
    color: '#000',
    textDecorationLine: 'underline',
    fontSize: 14,
  },
});
