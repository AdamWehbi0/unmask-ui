import React, { useEffect } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import { COLORS, SPACING, TYPOGRAPHY } from '../../utils/constants';
import { useMatchStore } from '../../store/matchStore';
import { useAuthStore } from '../../store/authStore';

export const MatchesScreen: React.FC = () => {
  const matches = useMatchStore((state) => state.matches);
  const loadMatches = useMatchStore((state) => state.loadMatches);
  const isLoading = useMatchStore((state) => state.isLoading);

  useEffect(() => {
    loadMatches();
  }, []);

  if (isLoading) {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>Matches</Text>
      </View>
    );
  }

  if (matches.length === 0) {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>Matches</Text>
        <Text style={styles.emptyText}>No matches yet. Start swiping!</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Matches</Text>
      <FlatList
        data={matches}
        renderItem={({ item }) => (
          <TouchableOpacity style={styles.matchItem}>
            <View style={styles.matchContent}>
              <Text style={styles.matchName}>Match ID: {item.matched_user_id}</Text>
              <Text style={styles.matchDate}>{item.matched_at}</Text>
            </View>
          </TouchableOpacity>
        )}
        keyExtractor={(item) => item.id}
        scrollEnabled={false}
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
  emptyText: {
    ...TYPOGRAPHY.body,
    color: COLORS.gray,
    textAlign: 'center',
    marginTop: SPACING.lg,
  },
  matchItem: {
    backgroundColor: COLORS.white,
    borderRadius: 12,
    padding: SPACING.md,
    marginBottom: SPACING.md,
  },
  matchContent: {
    gap: SPACING.sm,
  },
  matchName: {
    ...TYPOGRAPHY.body,
    fontWeight: '600',
    color: COLORS.dark,
  },
  matchDate: {
    ...TYPOGRAPHY.small,
    color: COLORS.gray,
  },
});
