import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Button } from '../../components/common/Button';
import { COLORS, SPACING, TYPOGRAPHY } from '../../utils/constants';
import { useAuthStore } from '../../store/authStore';

export const ProfileScreen: React.FC = () => {
  const user = useAuthStore((state) => state.user);
  const logout = useAuthStore((state) => state.logout);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Profile</Text>

      <View style={styles.card}>
        <Text style={styles.label}>Name</Text>
        <Text style={styles.value}>{user?.name}</Text>

        <Text style={styles.label}>Email</Text>
        <Text style={styles.value}>{user?.email}</Text>

        <Text style={styles.label}>Age</Text>
        <Text style={styles.value}>{user?.age}</Text>

        <Text style={styles.label}>Gender</Text>
        <Text style={styles.value}>{user?.gender}</Text>

        <Text style={styles.label}>Location</Text>
        <Text style={styles.value}>{user?.location}</Text>
      </View>

      <Button
        label="Logout"
        onPress={logout}
        variant="outline"
        style={styles.logoutButton}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    paddingHorizontal: SPACING.lg,
    paddingTop: SPACING.lg,
  },
  title: {
    ...TYPOGRAPHY.h2,
    color: COLORS.dark,
    marginBottom: SPACING.lg,
  },
  card: {
    backgroundColor: COLORS.white,
    borderRadius: 12,
    padding: SPACING.lg,
    marginBottom: SPACING.lg,
    gap: SPACING.md,
  },
  label: {
    ...TYPOGRAPHY.small,
    fontWeight: '600',
    color: COLORS.gray,
  },
  value: {
    ...TYPOGRAPHY.body,
    color: COLORS.dark,
    marginTop: -SPACING.sm,
  },
  logoutButton: {
    marginTop: SPACING.xl,
  },
});
