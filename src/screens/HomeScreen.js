import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Animated,
  Platform,
  FlatList,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import NeuBox from '../components/NeuBox';
import { COLORS, FONTS, SIZES } from '../theme';

// Categories data
const CATEGORIES = [
  { id: '1', name: 'All', icon: 'apps-outline' },
  { id: '2', name: 'SUV', icon: 'car-sport-outline' },
  { id: '3', name: 'Sedan', icon: 'car-outline' },
  { id: '4', name: 'Luxury', icon: 'diamond-outline' },
  { id: '5', name: 'Electric', icon: 'flash-outline' },
  { id: '6', name: 'Convertible', icon: 'sunny-outline' },
];

// Quick stats
const STATS = [
  { icon: 'car-sport', label: 'Cars Available', value: '0', color: '#6C63FF' },
  { icon: 'location', label: 'Cities', value: '0', color: '#FF6B6B' },
  { icon: 'people', label: 'Happy Users', value: '0', color: '#00B894' },
];

const HomeScreen = ({ navigation }) => {
  const [activeCategory, setActiveCategory] = useState('1');
  const fadeAnim = useRef(new Animated.Value(0)).current;

  React.useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 500,
      useNativeDriver: true,
    }).start();
  }, []);

  const renderCategory = ({ item }) => {
    const isActive = activeCategory === item.id;
    return (
      <TouchableOpacity
        key={item.id}
        onPress={() => setActiveCategory(item.id)}
        style={[
          styles.categoryChip,
          isActive && styles.categoryChipActive,
          Platform.select({
            web: {
              boxShadow: isActive
                ? `inset 2px 2px 5px ${COLORS.shadowDark}, inset -2px -2px 5px ${COLORS.shadowLight}`
                : `3px 3px 6px ${COLORS.shadowDark}, -3px -3px 6px ${COLORS.shadowLight}`,
            },
            ios: {
              shadowColor: COLORS.shadowDark,
              shadowOffset: { width: isActive ? 1 : 3, height: isActive ? 1 : 3 },
              shadowOpacity: isActive ? 0.15 : 0.3,
              shadowRadius: isActive ? 2 : 4,
            },
            android: { elevation: isActive ? 1 : 4 },
          }),
        ]}
      >
        <Ionicons
          name={item.icon}
          size={18}
          color={isActive ? COLORS.primary : COLORS.textMuted}
        />
        <Text
          style={[
            styles.categoryText,
            isActive && styles.categoryTextActive,
          ]}
        >
          {item.name}
        </Text>
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>Good Morning 👋</Text>
            <Text style={styles.headerTitle}>Find your perfect ride</Text>
          </View>
          <TouchableOpacity style={styles.notifBtn}>
            <Ionicons name="notifications-outline" size={24} color={COLORS.textPrimary} />
            <View style={styles.notifDot} />
          </TouchableOpacity>
        </View>

        {/* Search Bar */}
        <View style={styles.searchContainer}>
          <View style={styles.searchBar}>
            <Ionicons name="search-outline" size={20} color={COLORS.textMuted} />
            <Text style={styles.searchPlaceholder}>
              Search cars, brands, locations...
            </Text>
          </View>
          <TouchableOpacity style={styles.filterBtn}>
            <Ionicons name="options-outline" size={20} color={COLORS.white} />
          </TouchableOpacity>
        </View>

        {/* Action Cards — Rent or List */}
        <Animated.View style={[styles.actionRow, { opacity: fadeAnim }]}>
          <NeuBox style={styles.actionCard}>
            <TouchableOpacity style={styles.actionCardInner}>
              <View style={[styles.actionIcon, { backgroundColor: COLORS.primary + '15' }]}>
                <Ionicons name="key-outline" size={28} color={COLORS.primary} />
              </View>
              <Text style={styles.actionTitle}>Rent a Car</Text>
              <Text style={styles.actionSub}>Browse available cars near you</Text>
            </TouchableOpacity>
          </NeuBox>

          <NeuBox style={styles.actionCard}>
            <TouchableOpacity
              style={styles.actionCardInner}
              onPress={() => navigation.navigate('AddCar')}
            >
              <View style={[styles.actionIcon, { backgroundColor: COLORS.success + '15' }]}>
                <Ionicons name="add-circle-outline" size={28} color={COLORS.success} />
              </View>
              <Text style={styles.actionTitle}>List Your Car</Text>
              <Text style={styles.actionSub}>Earn by renting out your car</Text>
            </TouchableOpacity>
          </NeuBox>
        </Animated.View>

        {/* Categories */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Categories</Text>
          <TouchableOpacity>
            <Text style={styles.seeAll}>See All</Text>
          </TouchableOpacity>
        </View>
        <FlatList
          data={CATEGORIES}
          renderItem={renderCategory}
          keyExtractor={(item) => item.id}
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.categoryList}
        />

        {/* Stats */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Our Platform</Text>
        </View>
        <View style={styles.statsRow}>
          {STATS.map((stat, index) => (
            <NeuBox key={index} style={styles.statCard} intensity="small">
              <View style={styles.statInner}>
                <View style={[styles.statIcon, { backgroundColor: stat.color + '15' }]}>
                  <Ionicons name={stat.icon} size={22} color={stat.color} />
                </View>
                <Text style={styles.statValue}>{stat.value}</Text>
                <Text style={styles.statLabel}>{stat.label}</Text>
              </View>
            </NeuBox>
          ))}
        </View>

        {/* How it works */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>How It Works</Text>
        </View>
        <NeuBox style={styles.howCard}>
          <View style={styles.howInner}>
            {[
              { step: '1', icon: 'search-outline', title: 'Search', desc: 'Find a car that suits you' },
              { step: '2', icon: 'calendar-outline', title: 'Book', desc: 'Pick your dates & book' },
              { step: '3', icon: 'car-sport-outline', title: 'Drive', desc: 'Pick up and enjoy the ride' },
            ].map((item, i) => (
              <View key={i} style={styles.howStep}>
                <View style={styles.howStepNum}>
                  <Text style={styles.howStepNumText}>{item.step}</Text>
                </View>
                <View style={styles.howStepContent}>
                  <View style={styles.howStepIcon}>
                    <Ionicons name={item.icon} size={18} color={COLORS.primary} />
                  </View>
                  <View style={{ flex: 1 }}>
                    <Text style={styles.howStepTitle}>{item.title}</Text>
                    <Text style={styles.howStepDesc}>{item.desc}</Text>
                  </View>
                </View>
                {i < 2 && <View style={styles.howDivider} />}
              </View>
            ))}
          </View>
        </NeuBox>

        <View style={{ height: 20 }} />
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  scrollContent: {
    padding: SIZES.lg,
    paddingTop: Platform.OS === 'web' ? 20 : 56,
  },
  // Header
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SIZES.lg,
  },
  greeting: {
    ...FONTS.body,
    color: COLORS.textMuted,
    marginBottom: 2,
  },
  headerTitle: {
    ...FONTS.h2,
  },
  notifBtn: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: COLORS.surface,
    justifyContent: 'center',
    alignItems: 'center',
    ...Platform.select({
      web: {
        boxShadow: `3px 3px 6px ${COLORS.shadowDark}, -3px -3px 6px ${COLORS.shadowLight}`,
      },
      ios: {
        shadowColor: COLORS.shadowDark,
        shadowOffset: { width: 3, height: 3 },
        shadowOpacity: 0.3,
        shadowRadius: 4,
      },
      android: { elevation: 4 },
    }),
  },
  notifDot: {
    position: 'absolute',
    top: 12,
    right: 14,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: COLORS.accent,
  },
  // Search
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SIZES.lg,
    gap: SIZES.sm,
  },
  searchBar: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.surface,
    borderRadius: SIZES.radiusLg,
    paddingHorizontal: SIZES.md,
    paddingVertical: 14,
    gap: SIZES.sm,
    ...Platform.select({
      web: {
        boxShadow: `inset 2px 2px 5px ${COLORS.shadowDark}, inset -2px -2px 5px ${COLORS.shadowLight}`,
      },
      ios: {
        borderWidth: 1,
        borderColor: COLORS.shadowDark + '15',
      },
      android: {
        borderWidth: 1,
        borderColor: COLORS.shadowDark + '15',
      },
    }),
  },
  searchPlaceholder: {
    ...FONTS.body,
    color: COLORS.textMuted,
  },
  filterBtn: {
    width: 48,
    height: 48,
    borderRadius: SIZES.radius,
    backgroundColor: COLORS.primary,
    justifyContent: 'center',
    alignItems: 'center',
    ...Platform.select({
      web: {
        boxShadow: `3px 3px 8px ${COLORS.primaryDark}40`,
      },
      ios: {
        shadowColor: COLORS.primaryDark,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 6,
      },
      android: { elevation: 6 },
    }),
  },
  // Action Cards
  actionRow: {
    flexDirection: 'row',
    gap: SIZES.md,
    marginBottom: SIZES.lg,
  },
  actionCard: {
    flex: 1,
    padding: 0,
  },
  actionCardInner: {
    padding: SIZES.lg,
    alignItems: 'center',
  },
  actionIcon: {
    width: 56,
    height: 56,
    borderRadius: 28,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: SIZES.sm,
  },
  actionTitle: {
    ...FONTS.h3,
    fontSize: 15,
    textAlign: 'center',
    marginBottom: 2,
  },
  actionSub: {
    ...FONTS.caption,
    textAlign: 'center',
    fontSize: 11,
    lineHeight: 16,
  },
  // Section
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SIZES.md,
    marginTop: SIZES.sm,
  },
  sectionTitle: {
    ...FONTS.h3,
  },
  seeAll: {
    ...FONTS.body,
    color: COLORS.primary,
    fontWeight: '600',
    fontSize: 14,
  },
  // Categories
  categoryList: {
    paddingBottom: SIZES.md,
    gap: 12,
  },
  categoryChip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.surface,
    borderRadius: SIZES.radiusXl,
    paddingHorizontal: SIZES.md,
    paddingVertical: 10,
    gap: 6,
  },
  categoryChipActive: {
    backgroundColor: COLORS.primary + '12',
  },
  categoryText: {
    ...FONTS.caption,
    fontSize: 13,
    fontWeight: '500',
    color: COLORS.textMuted,
  },
  categoryTextActive: {
    color: COLORS.primary,
    fontWeight: '600',
  },
  // Stats
  statsRow: {
    flexDirection: 'row',
    gap: SIZES.sm,
    marginBottom: SIZES.md,
  },
  statCard: {
    flex: 1,
    padding: 0,
  },
  statInner: {
    padding: SIZES.md,
    alignItems: 'center',
  },
  statIcon: {
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: SIZES.sm,
  },
  statValue: {
    fontSize: 20,
    fontWeight: '700',
    color: COLORS.textPrimary,
  },
  statLabel: {
    ...FONTS.caption,
    fontSize: 11,
    marginTop: 2,
  },
  // How it works
  howCard: {
    padding: 0,
  },
  howInner: {
    padding: SIZES.lg,
  },
  howStep: {
    marginBottom: 4,
  },
  howStepContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SIZES.sm,
  },
  howStepNum: {
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: COLORS.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 6,
  },
  howStepNumText: {
    color: COLORS.white,
    fontSize: 11,
    fontWeight: '700',
  },
  howStepIcon: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: COLORS.primary + '10',
    justifyContent: 'center',
    alignItems: 'center',
  },
  howStepTitle: {
    ...FONTS.body,
    fontWeight: '600',
    color: COLORS.textPrimary,
    fontSize: 14,
  },
  howStepDesc: {
    ...FONTS.caption,
    fontSize: 12,
  },
  howDivider: {
    height: 1,
    backgroundColor: COLORS.shadowDark + '15',
    marginVertical: SIZES.sm,
  },
});

export default HomeScreen;
