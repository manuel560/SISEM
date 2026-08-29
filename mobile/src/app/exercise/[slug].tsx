import { getAssetUrl, getExercise } from '@bryllim/workout-guide';
import { Image } from 'expo-image';
import { Stack, useLocalSearchParams } from 'expo-router';
import { SymbolView } from 'expo-symbols';
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { MaxContentWidth, Spacing } from '@/constants/theme';
import { useFavorites } from '@/context/favorites-context';
import { useTheme } from '@/hooks/use-theme';

const EXERCISE_TYPE_LABELS: Record<string, string> = {
  weight_reps: 'Peso y repeticiones',
  bodyweight_reps: 'Peso corporal',
  duration: 'Duración',
  distance_duration: 'Distancia y duración',
  assisted_bodyweight: 'Peso corporal asistido',
};

export default function ExerciseDetailScreen() {
  const { slug } = useLocalSearchParams<{ slug: string }>();
  const exercise = getExercise(slug);
  const theme = useTheme();
  const { isFavorite, toggleFavorite } = useFavorites();
  const [frameIndex, setFrameIndex] = useState<1 | 2 | 3>(1);

  if (!exercise) {
    return (
      <ThemedView style={styles.notFound}>
        <ThemedText>No se encontró el ejercicio.</ThemedText>
      </ThemedView>
    );
  }

  const favorite = isFavorite(exercise.id);

  return (
    <SafeAreaView style={styles.safeArea} edges={['bottom']}>
      <Stack.Screen
        options={{
          title: exercise.name,
          headerRight: () => (
            <Pressable hitSlop={Spacing.two} onPress={() => toggleFavorite(exercise.id)}>
              <SymbolView
                name={{
                  ios: favorite ? 'star.fill' : 'star',
                  android: favorite ? 'star' : 'star_border',
                  web: 'star',
                }}
                tintColor={favorite ? '#F5A623' : theme.text}
                size={22}
              />
            </Pressable>
          ),
        }}
      />
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <ThemedView style={styles.container}>
          <ThemedView type="backgroundElement" style={styles.imageCard}>
            <Image
              source={{ uri: getAssetUrl(exercise.slug, frameIndex) ?? undefined }}
              style={styles.image}
              contentFit="contain"
              transition={150}
            />
          </ThemedView>

          <ThemedView style={styles.frameRow}>
            {exercise.frames.map((frame) => (
              <Pressable key={frame.index} onPress={() => setFrameIndex(frame.index)}>
                <ThemedView
                  type={frameIndex === frame.index ? 'backgroundSelected' : 'backgroundElement'}
                  style={styles.frameThumbWrapper}>
                  <Image
                    source={{ uri: getAssetUrl(exercise.slug, frame.index) ?? undefined }}
                    style={styles.frameThumb}
                    contentFit="contain"
                  />
                </ThemedView>
              </Pressable>
            ))}
          </ThemedView>

          <ThemedView style={styles.details}>
            <DetailRow label="Músculo principal" value={exercise.primaryMuscle} />
            {exercise.secondaryMuscles.length > 0 && (
              <DetailRow label="Músculos secundarios" value={exercise.secondaryMuscles.join(', ')} />
            )}
            <DetailRow label="Equipo" value={exercise.equipment} />
            <DetailRow
              label="Tipo"
              value={EXERCISE_TYPE_LABELS[exercise.exerciseType] ?? exercise.exerciseType}
            />
            {exercise.isStretch && <DetailRow label="Categoría" value="Estiramiento" />}
          </ThemedView>

          <ThemedText type="small" themeColor="textSecondary" style={styles.attribution}>
            Ilustración de {exercise.attribution.creator} · {exercise.attribution.license}
          </ThemedText>
        </ThemedView>
      </ScrollView>
    </SafeAreaView>
  );
}

function DetailRow({ label, value }: { label: string; value: string }) {
  return (
    <ThemedView style={styles.detailRow}>
      <ThemedText type="small" themeColor="textSecondary">
        {label}
      </ThemedText>
      <ThemedText type="smallBold">{value}</ThemedText>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  notFound: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  scrollContent: {
    flexDirection: 'row',
    justifyContent: 'center',
  },
  container: {
    flex: 1,
    width: '100%',
    maxWidth: MaxContentWidth,
    gap: Spacing.three,
    padding: Spacing.three,
  },
  imageCard: {
    borderRadius: Spacing.four,
    aspectRatio: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  image: {
    width: '80%',
    height: '80%',
  },
  frameRow: {
    flexDirection: 'row',
    gap: Spacing.two,
  },
  frameThumbWrapper: {
    flex: 1,
    aspectRatio: 1,
    borderRadius: Spacing.two,
    justifyContent: 'center',
    alignItems: 'center',
  },
  frameThumb: {
    width: '70%',
    height: '70%',
  },
  details: {
    gap: Spacing.two,
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: Spacing.one,
  },
  attribution: {
    marginTop: Spacing.two,
  },
});
