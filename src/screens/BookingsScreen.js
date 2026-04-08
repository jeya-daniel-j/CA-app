import React from 'react';
import { View, Text, StyleSheet, Platform } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, FONTS, SIZES } from '../theme';

const BookingsScreen = () => {
  return (
    <View style={styles.container}>
      <View style={styles.emptyState}>
        <View style={styles.iconCircle}>
          <Ionicons name="calendar-outline" size={48} color={COLORS.primary} />
        </View>
        <Text style={styles.title}>No Bookings Yet</Text>
        <Text style={styles.subtitle}>
          Your upcoming car rentals will appear here.{'\n'}Start exploring and book your first ride!
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    justifyContent: 'center',
    alignItems: 'center',
    padding: SIZES.lg,
  },
  emptyState: {
    alignItems: 'center',
  },
  iconCircle: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: COLORS.surface,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: SIZES.lg,
    ...Platform.select({
      web: {
        boxShadow: `6px 6px 12px ${COLORS.shadowDark}, -6px -6px 12px ${COLORS.shadowLight}`,
      },
      ios: {
        shadowColor: COLORS.shadowDark,
        shadowOffset: { width: 6, height: 6 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
      },
      android: { elevation: 8 },
    }),
  },
  title: {
    ...FONTS.h2,
    marginBottom: SIZES.sm,
  },
  subtitle: {
    ...FONTS.body,
    textAlign: 'center',
    lineHeight: 22,
    color: COLORS.textMuted,
  },
});

export default BookingsScreen;
