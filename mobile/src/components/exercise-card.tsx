import { getAssetUrl, type Exercise } from '@bryllim/workout-guide';
import { Link } from 'expo-router';
import { Image } from 'expo-image';
import { SymbolView } from 'expo-symbols';
import { Pressable, StyleSheet } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Spacing } from '@/constants/theme';
import { useFavorites } from '@/context/favorites-context';
import { useTheme } from '@/hooks/use-theme';

export function ExerciseCard({ exercise }: { exercise: Exercise }) {
  const theme = useTheme();
  const { isFavorite, toggleFavorite } = useFavorites();
  const favorite = isFavorite(exercise.id);

  return (
    <Link href={`/exercise/${exercise.slug}`} asChild>
      <Pressable style={({ pressed }) => pressed && styles.pressed}>
        <ThemedView type="backgroundElement" style={styles.card}>
          <Image
            source={{ uri: getAssetUrl(exercise.slug, 1) ?? undefined }}
            style={styles.image}
            contentFit="contain"
            transition={150}
          />
          <ThemedView style={styles.info}>
            <ThemedText type="smallBold" numberOfLines={1}>
              {exercise.name}
            </ThemedText>
            <ThemedText type="small" themeColor="textSecondary" numberOfLines={1}>
              {exercise.primaryMuscle} · {exercise.equipment}
            </ThemedText>
          </ThemedView>
          <Pressable
            hitSlop={Spacing.two}
            onPress={() => toggleFavorite(exercise.id)}
            style={styles.favoriteButton}>
            <SymbolView
              name={{
                ios: favorite ? 'star.fill' : 'star',
                android: favorite ? 'star' : 'star_border',
                web: 'star',
              }}
              tintColor={favorite ? '#F5A623' : theme.textSecondary}
              size={20}
            />
          </Pressable>
        </ThemedView>
      </Pressable>
    </Link>
  );
}

const styles = StyleSheet.create({
  pressed: {
    opacity: 0.7,
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.three,
    padding: Spacing.two,
    borderRadius: Spacing.three,
  },
  image: {
    width: 56,
    height: 56,
  },
  info: {
    flex: 1,
    gap: Spacing.half,
  },
  favoriteButton: {
    padding: Spacing.two,
  },
});
