import React, { useEffect, useState } from 'react';
import { ActivityIndicator, Pressable, Share, StyleSheet, View, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { QuoteCard } from '@/components/QuoteCard';
import { useRandomQuote } from '@/hooks/use-random-quote';
import * as Haptics from 'expo-haptics';
import * as Clipboard from 'expo-clipboard';
import { addFavorite, isFavorite, removeFavorite } from '@/services/favorites';

// Reference-inspired palette
const PINK_BG = '#FFEAF4';
const PINK_TEXT = '#FF7BAC';
function Sparkle({ style, size = 18 }: { style?: any; size?: number }) {
  return (
    <ThemedText style={[styles.sparkleEmoji, { fontSize: size }, style]}>✨</ThemedText>
  );
}

export default function HomeScreen() {
  const { quote, loading, error, refresh } = useRandomQuote();
  const [fav, setFav] = useState(false);

  const onRefresh = async () => {
    if (loading) return;
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    await refresh();
  };

  useEffect(() => {
    (async () => {
      if (quote) {
        const f = await isFavorite(quote);
        setFav(f);
      } else {
        setFav(false);
      }
    })();
  }, [quote]);

  const onCopy = async () => {
    if (!quote) return;
    await Clipboard.setStringAsync(`"${quote.text}" — ${quote.author}`);
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
  };

  const onShare = async () => {
    if (!quote) return;
    await Share.share({ message: `"${quote.text}" — ${quote.author}` });
  };

  const onToggleFavorite = async () => {
    if (!quote) return;
    if (fav) {
      await removeFavorite(quote);
      setFav(false);
    } else {
      await addFavorite(quote);
      setFav(true);
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    }
  };

  return (
    <SafeAreaView style={[styles.safeArea, { backgroundColor: PINK_BG }]}> 
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <ThemedView style={[styles.page, { backgroundColor: PINK_BG }]}> 
          <Sparkle style={{ position: 'absolute', right: 12, bottom: 12 }} size={22} />
          <ThemedView style={{ alignItems: 'center' }}>
            <ThemedText
              type="title"
              style={{ color: PINK_TEXT, fontFamily: 'PressStart2P_400Regular', textTransform: 'uppercase', letterSpacing: 1 }}
            >
              Quote of the Day
            </ThemedText>
          </ThemedView>

          <ThemedView style={{ gap: 16 }}>
            {loading && !quote ? (
              <View style={{ alignItems: 'center', gap: 8 }}>
                <ActivityIndicator color={PINK_TEXT} />
                <ThemedText style={{ color: PINK_TEXT, opacity: 0.7 }}>Fetching inspiration…</ThemedText>
              </View>
            ) : quote ? (
              <QuoteCard text={quote.text} author={quote.author} color={PINK_TEXT} pixel />
            ) : (
              <ThemedText style={{ color: PINK_TEXT }}>Welcome! Tap refresh to load a quote.</ThemedText>
            )}
            {error ? <ThemedText style={{ color: '#cc3333' }}>{error}</ThemedText> : null}

            <View style={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'flex-end', gap: 8 }}>
              <Pressable onPress={onCopy} disabled={!quote} style={({ pressed }) => [{ borderColor: PINK_TEXT, borderWidth: StyleSheet.hairlineWidth, borderRadius: 12, paddingVertical: 10, paddingHorizontal: 16 }, pressed && { opacity: 0.8 }, !quote && { opacity: 0.6 }]} accessibilityRole="button" accessibilityLabel="Copy quote">
                <ThemedText type="defaultSemiBold" style={{ color: PINK_TEXT }}>Copy</ThemedText>
              </Pressable>
              <Pressable onPress={onShare} disabled={!quote} style={({ pressed }) => [{ borderColor: PINK_TEXT, borderWidth: StyleSheet.hairlineWidth, borderRadius: 12, paddingVertical: 10, paddingHorizontal: 16 }, pressed && { opacity: 0.8 }, !quote && { opacity: 0.6 }]} accessibilityRole="button" accessibilityLabel="Share quote">
                <ThemedText type="defaultSemiBold" style={{ color: PINK_TEXT }}>Share</ThemedText>
              </Pressable>
              <Pressable onPress={onToggleFavorite} disabled={!quote} style={({ pressed }) => [{ borderColor: PINK_TEXT, borderWidth: StyleSheet.hairlineWidth, borderRadius: 12, paddingVertical: 10, paddingHorizontal: 16 }, pressed && { opacity: 0.8 }, !quote && { opacity: 0.6 }]} accessibilityRole="button" accessibilityLabel="Toggle favorite">
                <ThemedText type="defaultSemiBold" style={{ color: PINK_TEXT }}>{fav ? 'Unfavorite' : 'Favorite'}</ThemedText>
              </Pressable>
              <Pressable onPress={onRefresh} disabled={loading} style={({ pressed }) => [{ backgroundColor: PINK_TEXT, borderRadius: 12, paddingVertical: 10, paddingHorizontal: 16 }, pressed && { opacity: 0.9 }, loading && { opacity: 0.6 }]} accessibilityRole="button" accessibilityLabel="Refresh quote">
                <ThemedText type="defaultSemiBold" style={{ color: 'white' }}>{loading ? 'Refreshing…' : 'Refresh'}</ThemedText>
              </Pressable>
            </View>
          </ThemedView>
        </ThemedView>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
  },
  page: {
    alignSelf: 'center',
    width: '100%',
    maxWidth: 720,
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 24,
    gap: 16,
  },
  titleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  content: {
    gap: 16,
    marginBottom: 24,
  },
  actionsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    justifyContent: 'flex-end',
  },
  center: {
    alignItems: 'center',
    gap: 8,
  },
  muted: {
    opacity: 0.7,
  },
  error: {
    color: '#cc3333',
  },
  button: {
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 12,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: '#999',
  },
  buttonPrimary: {
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 12,
    backgroundColor: '#A1CEDC',
  },
  buttonDisabled: {
    opacity: 0.6,
  },
  sparkleEmoji: {
    textShadowColor: 'rgba(0,0,0,0.05)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 2,
  },
});
