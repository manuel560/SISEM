import { exercises } from '@bryllim/workout-guide';
import { useMemo } from 'react';
import { FlatList, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ExerciseCard } from '@/components/exercise-card';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { BottomTabInset, MaxContentWidth, Spacing } from '@/constants/theme';
import { useFavorites } from '@/context/favorites-context';

export default function FavoritesScreen() {
  const { favoriteIds } = useFavorites();

  const favoriteExercises = useMemo(
    () => exercises.filter((exercise) => favoriteIds.includes(exercise.id)),
    [favoriteIds],
  );

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <ThemedView style={styles.container}>
        <ThemedText type="title" style={styles.title}>
          Favoritos
        </ThemedText>

        <FlatList
          data={favoriteExercises}
          keyExtractor={(exercise) => exercise.id}
          renderItem={({ item }) => <ExerciseCard exercise={item} />}
          contentContainerStyle={styles.list}
          ListEmptyComponent={
            <ThemedText themeColor="textSecondary" style={styles.empty}>
              Todavía no marcaste ejercicios como favoritos.{'\n'}Tocá la estrella en un ejercicio
              para guardarlo acá.
            </ThemedText>
          }
        />
      </ThemedView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  container: {
    flex: 1,
    alignSelf: 'center',
    width: '100%',
    maxWidth: MaxContentWidth,
  },
  title: {
    fontSize: 32,
    lineHeight: 38,
    paddingHorizontal: Spacing.three,
    paddingBottom: Spacing.three,
  },
  list: {
    gap: Spacing.two,
    paddingHorizontal: Spacing.three,
    paddingBottom: BottomTabInset + Spacing.four,
  },
  empty: {
    textAlign: 'center',
    marginTop: Spacing.five,
  },
});
