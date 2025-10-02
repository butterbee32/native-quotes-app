import React, { useCallback, useState } from 'react';
import { FlatList, Pressable, StyleSheet, View } from 'react-native';
import { Image } from 'expo-image';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { removeFavoriteByKey, getFavorites } from '@/services/favorites';
import { useFocusEffect } from 'expo-router';

const PINK_BG = '#FFEAF4';
const PINK_TEXT = '#FF7BAC';

export default function FavoritesScreen() {
  const [items, setItems] = useState<Array<{ key: string; text: string; author: string }>>([]);
  const [loading, setLoading] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    const favs = await getFavorites();
    setItems(favs);
    setLoading(false);
  }, []);

  useFocusEffect(
    useCallback(() => {
      load();
    }, [load])
  );

  const onRemove = async (key: string) => {
    await removeFavoriteByKey(key);
    await load();
  };

  return (
    <ThemedView style={[styles.container, { backgroundColor: PINK_BG }]}>
      <ThemedText
        type="title"
        style={[styles.header, { color: PINK_TEXT, fontFamily: 'PressStart2P_400Regular', textTransform: 'uppercase', letterSpacing: 1 }]}
      >
        Favorites
      </ThemedText>
      <FlatList
        data={items}
        keyExtractor={(item) => item.key}
        refreshing={loading}
        onRefresh={load}
        ListEmptyComponent={() => (
          <View style={styles.empty}>
            <Image
              source={require('@/assets/images/partial-react-logo.png')}
              style={styles.emptyImage}
            />
            <ThemedText type="subtitle" style={{ color: PINK_TEXT }}>No favorites yet</ThemedText>
            <ThemedText style={[styles.muted, { color: PINK_TEXT }]}>Tap the heart on a quote to save it.</ThemedText>
          </View>
        )}
        renderItem={({ item }) => (
          <ThemedView style={styles.card}>
            <ThemedText style={[styles.quote, { color: PINK_TEXT }]}>“{item.text}”</ThemedText>
            <ThemedText style={[styles.author, { color: PINK_TEXT }]}>— {item.author}</ThemedText>
            <Pressable onPress={() => onRemove(item.key)} style={({pressed}) => [styles.removeBtn, { borderColor: PINK_TEXT }, pressed && {opacity:0.8}]}
              accessibilityRole="button" accessibilityLabel="Remove favorite">
              <ThemedText type="defaultSemiBold" style={{ color: PINK_TEXT }}>Remove</ThemedText>
            </Pressable>
          </ThemedView>
        )}
      />
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, gap: 12 },
  header: { marginBottom: 8 },
  empty: { alignItems: 'center', gap: 8, marginTop: 56 },
  emptyImage: { width: 96, height: 96, opacity: 0.7 },
  muted: { opacity: 0.7 },
  card: { borderRadius: 16, padding: 16, gap: 8 },
  quote: { fontSize: 18, lineHeight: 26 },
  author: { alignSelf: 'flex-end', opacity: 0.8 },
  removeBtn: { alignSelf: 'flex-end', paddingVertical: 8, paddingHorizontal: 12, borderRadius: 10, borderWidth: StyleSheet.hairlineWidth, borderColor: '#999' },
});
