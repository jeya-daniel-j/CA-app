import React, { useRef } from 'react';
import {
  Pressable,
  Text,
  StyleSheet,
  Animated,
  Platform,
  View,
} from 'react-native';
import { COLORS, SIZES, FONTS } from '../theme';

const NeuButton = ({
  title,
  onPress,
  style,
  textStyle,
  variant = 'primary', // 'primary' | 'outline' | 'ghost'
  icon,
  disabled = false,
}) => {
  const scaleAnim = useRef(new Animated.Value(1)).current;

  const handlePressIn = () => {
    Animated.spring(scaleAnim, {
      toValue: 0.96,
      useNativeDriver: true,
    }).start();
  };

  const handlePressOut = () => {
    Animated.spring(scaleAnim, {
      toValue: 1,
      friction: 3,
      useNativeDriver: true,
    }).start();
  };

  const isPrimary = variant === 'primary';
  const isOutline = variant === 'outline';

  return (
    <Animated.View
      style={[
        styles.shadowWrap,
        isPrimary && styles.primaryShadow,
        !isPrimary && styles.neuShadow,
        { transform: [{ scale: scaleAnim }] },
        disabled && { opacity: 0.5 },
        style,
      ]}
    >
      <Pressable
        onPress={onPress}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        disabled={disabled}
        style={[
          styles.button,
          isPrimary && styles.primaryButton,
          isOutline && styles.outlineButton,
          !isPrimary && !isOutline && styles.ghostButton,
        ]}
      >
        {icon && <View style={styles.iconWrap}>{icon}</View>}
        <Text
          style={[
            FONTS.button,
            isPrimary && { color: COLORS.white },
            isOutline && { color: COLORS.primary },
            !isPrimary && !isOutline && { color: COLORS.textPrimary },
            textStyle,
          ]}
        >
          {title}
        </Text>
      </Pressable>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  shadowWrap: {
    borderRadius: SIZES.radiusLg,
  },
  neuShadow: {
    backgroundColor: COLORS.surface,
    ...Platform.select({
      web: {
        boxShadow: `4px 4px 8px ${COLORS.shadowDark}, -4px -4px 8px ${COLORS.shadowLight}`,
      },
      ios: {
        shadowColor: COLORS.shadowDark,
        shadowOffset: { width: 4, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 6,
      },
      android: { elevation: 6 },
    }),
  },
  primaryShadow: {
    ...Platform.select({
      web: {
        boxShadow: `4px 4px 10px ${COLORS.shadowDark}`,
      },
      ios: {
        shadowColor: COLORS.primaryDark,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.35,
        shadowRadius: 8,
      },
      android: { elevation: 8 },
    }),
  },
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 15,
    paddingHorizontal: SIZES.xl,
    borderRadius: SIZES.radiusLg,
  },
  primaryButton: {
    backgroundColor: COLORS.primary,
  },
  outlineButton: {
    backgroundColor: COLORS.surface,
    borderWidth: 2,
    borderColor: COLORS.primary,
  },
  ghostButton: {
    backgroundColor: COLORS.surface,
  },
  iconWrap: {
    marginRight: SIZES.sm,
  },
});

export default NeuButton;
