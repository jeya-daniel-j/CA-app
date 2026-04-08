import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Animated,
  Platform,
  KeyboardAvoidingView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import NeuBox from '../components/NeuBox';
import NeuButton from '../components/NeuButton';
import NeuInput from '../components/NeuInput';
import { COLORS, FONTS, SIZES } from '../theme';

const CAR_TYPES = ['Sedan', 'SUV', 'Hatchback', 'Luxury', 'Electric', 'Convertible'];
const FUEL_TYPES = ['Petrol', 'Diesel', 'Electric', 'Hybrid'];
const TRANSMISSION_TYPES = ['Automatic', 'Manual'];

const AddCarScreen = () => {
  const [carName, setCarName] = useState('');
  const [registrationNumber, setRegistrationNumber] = useState('');
  const [brand, setBrand] = useState('');
  const [model, setModel] = useState('');
  const [year, setYear] = useState('');
  const [selectedType, setSelectedType] = useState('');
  const [selectedFuel, setSelectedFuel] = useState('');
  const [selectedTransmission, setSelectedTransmission] = useState('');
  const [seats, setSeats] = useState('');
  const [pricePerDay, setPricePerDay] = useState('');
  const [location, setLocation] = useState('');
  const [description, setDescription] = useState('');

  // Owner details
  const [ownerName, setOwnerName] = useState('');
  const [ownerPhone, setOwnerPhone] = useState('');
  const [ownerEmail, setOwnerEmail] = useState('');
  const [ownerAddress, setOwnerAddress] = useState('');

  const [submitted, setSubmitted] = useState(false);
  const fadeAnim = useRef(new Animated.Value(0)).current;

  React.useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 500,
      useNativeDriver: true,
    }).start();
  }, []);

  const handleSubmit = () => {
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  const ChipSelector = ({ options, selected, onSelect, label }) => (
    <View style={styles.chipSection}>
      <Text style={styles.chipLabel}>{label}</Text>
      <View style={styles.chipRow}>
        {options.map((opt) => {
          const isActive = selected === opt;
          return (
            <TouchableOpacity
              key={opt}
              onPress={() => onSelect(opt)}
              style={[
                styles.chip,
                isActive && styles.chipActive,
                Platform.select({
                  web: {
                    boxShadow: isActive
                      ? `inset 2px 2px 4px ${COLORS.shadowDark}, inset -2px -2px 4px ${COLORS.shadowLight}`
                      : `2px 2px 5px ${COLORS.shadowDark}, -2px -2px 5px ${COLORS.shadowLight}`,
                  },
                  ios: {
                    shadowColor: COLORS.shadowDark,
                    shadowOffset: { width: isActive ? 1 : 2, height: isActive ? 1 : 2 },
                    shadowOpacity: isActive ? 0.15 : 0.25,
                    shadowRadius: isActive ? 2 : 4,
                  },
                  android: { elevation: isActive ? 1 : 3 },
                }),
              ]}
            >
              <Text style={[styles.chipText, isActive && styles.chipTextActive]}>
                {opt}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>List Your Car</Text>
          <Text style={styles.headerSub}>
            Fill in the details to put your car up for rent
          </Text>
        </View>

        {/* Success banner */}
        {submitted && (
          <View style={styles.successBanner}>
            <Ionicons name="checkmark-circle" size={20} color={COLORS.success} />
            <Text style={styles.successText}>Car listed successfully!</Text>
          </View>
        )}

        {/* Car Details Section */}
        <Animated.View style={{ opacity: fadeAnim }}>
          <NeuBox style={styles.sectionCard}>
            <View style={styles.sectionInner}>
              <View style={styles.sectionTitleRow}>
                <View style={styles.sectionIcon}>
                  <Ionicons name="car-sport" size={20} color={COLORS.primary} />
                </View>
                <Text style={styles.sectionTitle}>Car Details</Text>
              </View>

              <NeuInput
                placeholder="Car Name (e.g. Tesla Model 3)"
                value={carName}
                onChangeText={setCarName}
                iconName="car-outline"
              />

              <NeuInput
                placeholder="Vehicle Registration Number"
                value={registrationNumber}
                onChangeText={setRegistrationNumber}
                iconName="document-outline"
                autoCapitalize="characters"
              />

              <View style={styles.row}>
                <View style={styles.halfInput}>
                  <NeuInput
                    placeholder="Brand"
                    value={brand}
                    onChangeText={setBrand}
                    iconName="business-outline"
                  />
                </View>
                <View style={styles.halfInput}>
                  <NeuInput
                    placeholder="Model"
                    value={model}
                    onChangeText={setModel}
                    iconName="pricetag-outline"
                  />
                </View>
              </View>

              <View style={styles.row}>
                <View style={styles.halfInput}>
                  <NeuInput
                    placeholder="Year"
                    value={year}
                    onChangeText={setYear}
                    iconName="calendar-outline"
                    keyboardType="numeric"
                  />
                </View>
                <View style={styles.halfInput}>
                  <NeuInput
                    placeholder="Seats"
                    value={seats}
                    onChangeText={setSeats}
                    iconName="people-outline"
                    keyboardType="numeric"
                  />
                </View>
              </View>

              <ChipSelector
                label="Car Type"
                options={CAR_TYPES}
                selected={selectedType}
                onSelect={setSelectedType}
              />

              <ChipSelector
                label="Fuel Type"
                options={FUEL_TYPES}
                selected={selectedFuel}
                onSelect={setSelectedFuel}
              />

              <ChipSelector
                label="Transmission"
                options={TRANSMISSION_TYPES}
                selected={selectedTransmission}
                onSelect={setSelectedTransmission}
              />

              <NeuInput
                placeholder="Price per Day ($)"
                value={pricePerDay}
                onChangeText={setPricePerDay}
                iconName="cash-outline"
                keyboardType="numeric"
              />

              <NeuInput
                placeholder="Pickup Location"
                value={location}
                onChangeText={setLocation}
                iconName="location-outline"
              />

              <NeuInput
                placeholder="Short Description (optional)"
                value={description}
                onChangeText={setDescription}
                iconName="document-text-outline"
              />

              {/* Upload placeholder */}
              <TouchableOpacity style={styles.uploadArea}>
                <Ionicons name="cloud-upload-outline" size={32} color={COLORS.primary} />
                <Text style={styles.uploadText}>Upload Car Photos</Text>
                <Text style={styles.uploadHint}>Tap to select images</Text>
              </TouchableOpacity>
            </View>
          </NeuBox>
        </Animated.View>

        {/* Owner Details Section */}
        <Animated.View style={{ opacity: fadeAnim }}>
          <NeuBox style={styles.sectionCard}>
            <View style={styles.sectionInner}>
              <View style={styles.sectionTitleRow}>
                <View style={styles.sectionIcon}>
                  <Ionicons name="person" size={20} color={COLORS.primary} />
                </View>
                <Text style={styles.sectionTitle}>Owner Details</Text>
              </View>

              <NeuInput
                placeholder="Full Name"
                value={ownerName}
                onChangeText={setOwnerName}
                iconName="person-outline"
                autoCapitalize="words"
              />

              <NeuInput
                placeholder="Phone Number"
                value={ownerPhone}
                onChangeText={setOwnerPhone}
                iconName="call-outline"
                keyboardType="phone-pad"
              />

              <NeuInput
                placeholder="Email Address"
                value={ownerEmail}
                onChangeText={setOwnerEmail}
                iconName="mail-outline"
                keyboardType="email-address"
              />

              <NeuInput
                placeholder="Address / City"
                value={ownerAddress}
                onChangeText={setOwnerAddress}
                iconName="home-outline"
              />
            </View>
          </NeuBox>
        </Animated.View>

        {/* Submit */}
        <NeuButton
          title="List My Car for Rent"
          onPress={handleSubmit}
          style={styles.submitBtn}
          icon={<Ionicons name="add-circle-outline" size={20} color={COLORS.white} />}
        />

        <View style={{ height: 30 }} />
      </ScrollView>
    </KeyboardAvoidingView>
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
    maxWidth: 520,
    width: '100%',
    alignSelf: 'center',
  },
  // Header
  header: {
    marginBottom: SIZES.lg,
  },
  headerTitle: {
    ...FONTS.h1,
    marginBottom: 4,
  },
  headerSub: {
    ...FONTS.body,
    color: COLORS.textMuted,
  },
  // Success
  successBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.success + '15',
    padding: SIZES.md,
    borderRadius: SIZES.radius,
    marginBottom: SIZES.md,
    gap: SIZES.sm,
  },
  successText: {
    ...FONTS.body,
    color: COLORS.success,
    fontWeight: '600',
  },
  // Section cards
  sectionCard: {
    padding: 0,
    marginBottom: SIZES.lg,
  },
  sectionInner: {
    padding: SIZES.lg,
  },
  sectionTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SIZES.lg,
    gap: SIZES.sm,
  },
  sectionIcon: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: COLORS.primary + '12',
    justifyContent: 'center',
    alignItems: 'center',
  },
  sectionTitle: {
    ...FONTS.h3,
  },
  // Row layout
  row: {
    flexDirection: 'row',
    gap: SIZES.sm,
  },
  halfInput: {
    flex: 1,
  },
  // Chips
  chipSection: {
    marginBottom: SIZES.md,
  },
  chipLabel: {
    ...FONTS.body,
    fontWeight: '500',
    color: COLORS.textPrimary,
    marginBottom: SIZES.sm,
    fontSize: 13,
  },
  chipRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  chip: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: SIZES.radiusFull,
    backgroundColor: COLORS.surface,
  },
  chipActive: {
    backgroundColor: COLORS.primary + '15',
  },
  chipText: {
    fontSize: 13,
    fontWeight: '500',
    color: COLORS.textMuted,
  },
  chipTextActive: {
    color: COLORS.primary,
    fontWeight: '600',
  },
  // Upload area
  uploadArea: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: SIZES.xl,
    borderRadius: SIZES.radius,
    borderWidth: 2,
    borderColor: COLORS.primary + '25',
    borderStyle: 'dashed',
    backgroundColor: COLORS.primary + '06',
    marginTop: SIZES.sm,
  },
  uploadText: {
    ...FONTS.body,
    color: COLORS.primary,
    fontWeight: '600',
    marginTop: SIZES.sm,
  },
  uploadHint: {
    ...FONTS.caption,
    color: COLORS.textMuted,
    marginTop: 2,
  },
  // Submit
  submitBtn: {
    marginTop: SIZES.sm,
  },
});

export default AddCarScreen;
