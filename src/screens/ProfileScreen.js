import React from 'react';
import { View, Text, StyleSheet, Platform, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import NeuBox from '../components/NeuBox';
import { COLORS, FONTS, SIZES } from '../theme';

const ProfileScreen = ({ navigation }) => {
  const menuItems = [
    { icon: 'person-outline', label: 'Edit Profile' },
    { icon: 'card-outline', label: 'Payment Methods' },
    { icon: 'notifications-outline', label: 'Notifications' },
    { icon: 'shield-checkmark-outline', label: 'Privacy & Security' },
    { icon: 'help-circle-outline', label: 'Help & Support' },
    { icon: 'information-circle-outline', label: 'About' },
  ];

  return (
    <View style={styles.container}>
      {/* Profile Header */}
      <View style={styles.profileHeader}>
        <View style={styles.avatarCircle}>
          <Ionicons name="person" size={40} color={COLORS.primary} />
        </View>
        <Text style={styles.name}>Guest User</Text>
        <Text style={styles.email}>guest@rideease.com</Text>
      </View>

      {/* Menu Items */}
      <NeuBox style={styles.menuCard}>
        <View style={styles.menuInner}>
          {menuItems.map((item, index) => (
            <TouchableOpacity
              key={index}
              style={[
                styles.menuItem,
                index < menuItems.length - 1 && styles.menuItemBorder,
              ]}
            >
              <View style={styles.menuLeft}>
                <View style={styles.menuIcon}>
                  <Ionicons name={item.icon} size={20} color={COLORS.primary} />
                </View>
                <Text style={styles.menuLabel}>{item.label}</Text>
              </View>
              <Ionicons name="chevron-forward" size={18} color={COLORS.textMuted} />
            </TouchableOpacity>
          ))}
        </View>
      </NeuBox>

      {/* Logout */}
      <TouchableOpacity
        style={styles.logoutBtn}
        onPress={() => navigation.getParent()?.reset({ index: 0, routes: [{ name: 'Login' }] })}
      >
        <Ionicons name="log-out-outline" size={20} color={COLORS.accent} />
        <Text style={styles.logoutText}>Log Out</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    padding: SIZES.lg,
    paddingTop: Platform.OS === 'web' ? 30 : 60,
  },
  profileHeader: {
    alignItems: 'center',
    marginBottom: SIZES.xl,
  },
  avatarCircle: {
    width: 90,
    height: 90,
    borderRadius: 45,
    backgroundColor: COLORS.surface,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: SIZES.md,
    ...Platform.select({
      web: {
        boxShadow: `6px 6px 12px ${COLORS.shadowDark}, -6px -6px 12px ${COLORS.shadowLight}`,
      },
      ios: {
        shadowColor: COLORS.shadowDark,
        shadowOffset: { width: 6, height: 6 },
        shadowOpacity: 0.35,
        shadowRadius: 8,
      },
      android: { elevation: 8 },
    }),
  },
  name: {
    ...FONTS.h2,
    marginBottom: 2,
  },
  email: {
    ...FONTS.body,
    color: COLORS.textMuted,
  },
  menuCard: {
    padding: 0,
  },
  menuInner: {
    padding: SIZES.sm,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 14,
    paddingHorizontal: SIZES.sm,
  },
  menuItemBorder: {
    borderBottomWidth: 1,
    borderBottomColor: COLORS.shadowDark + '12',
  },
  menuLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SIZES.md,
  },
  menuIcon: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: COLORS.primary + '10',
    justifyContent: 'center',
    alignItems: 'center',
  },
  menuLabel: {
    ...FONTS.body,
    color: COLORS.textPrimary,
    fontWeight: '500',
  },
  logoutBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: SIZES.sm,
    marginTop: SIZES.xl,
    paddingVertical: SIZES.md,
  },
  logoutText: {
    ...FONTS.body,
    color: COLORS.accent,
    fontWeight: '600',
  },
});

export default ProfileScreen;
