import React from 'react';
import { View, StyleSheet, Platform } from 'react-native';
import { COLORS, SIZES } from '../theme';

const NeuBox = ({
  children,
  style,
  innerStyle,
  intensity = 'normal', // 'normal' | 'small' | 'flat'
}) => {
  const outerShadow =
    intensity === 'small'
      ? styles.outerSmall
      : intensity === 'flat'
      ? styles.flat
      : styles.outer;

  return (
    <View style={[outerShadow, styles.base, style]}>
      <View style={[styles.inner, innerStyle]}>{children}</View>
    </View>
  );
};

const styles = StyleSheet.create({
  base: {
    borderRadius: SIZES.radius,
    backgroundColor: COLORS.surface,
  },
  outer: {
    ...Platform.select({
      ios: {
        shadowColor: COLORS.shadowDark,
        shadowOffset: { width: 6, height: 6 },
        shadowOpacity: 0.35,
        shadowRadius: 8,
      },
      android: {
        elevation: 8,
      },
      web: {
        boxShadow: `6px 6px 12px ${COLORS.shadowDark}, -6px -6px 12px ${COLORS.shadowLight}`,
      },
    }),
  },
  outerSmall: {
    ...Platform.select({
      ios: {
        shadowColor: COLORS.shadowDark,
        shadowOffset: { width: 3, height: 3 },
        shadowOpacity: 0.3,
        shadowRadius: 4,
      },
      android: {
        elevation: 4,
      },
      web: {
        boxShadow: `3px 3px 6px ${COLORS.shadowDark}, -3px -3px 6px ${COLORS.shadowLight}`,
      },
    }),
  },
  flat: {
    ...Platform.select({
      web: {
        boxShadow: `inset 2px 2px 5px ${COLORS.shadowDark}, inset -2px -2px 5px ${COLORS.shadowLight}`,
      },
      ios: {
        borderWidth: 1,
        borderColor: COLORS.shadowDark + '20',
      },
      android: {
        borderWidth: 1,
        borderColor: COLORS.shadowDark + '20',
      },
    }),
  },
  inner: {
    borderRadius: SIZES.radius,
    overflow: 'hidden',
  },
});

export default NeuBox;
