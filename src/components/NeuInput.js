import React, { useState, useRef } from 'react';
import { View, TextInput, StyleSheet, Platform, Animated } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SIZES, FONTS } from '../theme';

const NeuInput = ({
  placeholder,
  value,
  onChangeText,
  secureTextEntry = false,
  iconName,
  keyboardType = 'default',
  autoCapitalize = 'none',
  style,
}) => {
  const [focused, setFocused] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const focusAnim = useRef(new Animated.Value(0)).current;

  const handleFocus = () => {
    setFocused(true);
    Animated.timing(focusAnim, {
      toValue: 1,
      duration: 200,
      useNativeDriver: false, // Color and shadow props don't support native driver
    }).start();
  };

  const handleBlur = () => {
    setFocused(false);
    Animated.timing(focusAnim, {
      toValue: 0,
      duration: 200,
      useNativeDriver: false,
    }).start();
  };

  const borderColor = focusAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['transparent', COLORS.primary + '80'],
  });

  const glowOpacity = focusAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [0, 1],
  });

  return (
    <Animated.View
      style={[
        styles.wrapper,
        { borderColor: borderColor, borderWidth: 1.5 },
        style,
        focused && Platform.OS === 'web' && {
          boxShadow: `inset 3px 3px 6px ${COLORS.shadowDark}, inset -3px -3px 6px ${COLORS.shadowLight}, 0 0 10px ${COLORS.primary}20`,
        }
      ]}
    >
      {iconName && (
        <Ionicons
          name={iconName}
          size={20}
          color={focused ? COLORS.primary : COLORS.textMuted}
          style={styles.icon}
        />
      )}
      <TextInput
        style={styles.input}
        placeholder={placeholder}
        placeholderTextColor={COLORS.textMuted}
        value={value}
        onChangeText={onChangeText}
        secureTextEntry={secureTextEntry && !showPassword}
        keyboardType={keyboardType}
        autoCapitalize={autoCapitalize}
        onFocus={handleFocus}
        onBlur={handleBlur}
      />
      {secureTextEntry && (
        <Ionicons
          name={showPassword ? 'eye-off-outline' : 'eye-outline'}
          size={20}
          color={COLORS.textMuted}
          style={styles.eyeIcon}
          onPress={() => setShowPassword(!showPassword)}
        />
      )}
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.surface,
    borderRadius: SIZES.radiusLg,
    paddingHorizontal: SIZES.md,
    paddingVertical: Platform.OS === 'ios' ? 16 : 4,
    marginBottom: SIZES.md,
    ...Platform.select({
      web: {
        boxShadow: `inset 3px 3px 6px ${COLORS.shadowDark}, inset -3px -3px 6px ${COLORS.shadowLight}`,
      },
      ios: {
        borderWidth: 1,
        borderColor: COLORS.shadowDark + '18',
      },
      android: {
        borderWidth: 1,
        borderColor: COLORS.shadowDark + '18',
      },
    }),
  },
  // wrapperFocused is now handled via Animated.View style
  wrapperFocused: {},
  icon: {
    marginRight: SIZES.sm,
  },
  eyeIcon: {
    marginLeft: SIZES.sm,
    padding: 4,
  },
  input: {
    flex: 1,
    ...FONTS.body,
    color: COLORS.textPrimary,
    fontSize: 15,
    paddingVertical: Platform.OS === 'web' ? 12 : 8,
    ...Platform.select({
      web: {
        outlineStyle: 'none',
      },
    }),
  },
});

export default NeuInput;
