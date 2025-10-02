import React, { useMemo, useState } from 'react';
import { StyleSheet, ScrollView, View, TextInput, FlatList, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Collapsible } from '@/components/ui/collapsible';
import { ExternalLink } from '@/components/external-link';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { QuoteCard } from '@/components/QuoteCard';
import { LOCAL_QUOTES } from '@/assets/quotes';
import * as Clipboard from 'expo-clipboard';

const PINK_BG = '#FFEAF4';
const PINK_TEXT = '#FF7BAC';

function Sparkle({ style, size = 18 }: { style?: any; size?: number }) {
  return <ThemedText style={[styles.sparkleEmoji, { fontSize: size }, style]}>✨</ThemedText>;
}

export default function TabTwoScreen() {
  const [q, setQ] = useState('');
  const filtered = useMemo(() => {
    const needle = q.trim().toLowerCase();
    if (!needle) return LOCAL_QUOTES;
    return LOCAL_QUOTES.filter(
      it => it.text.toLowerCase().includes(needle) || it.author.toLowerCase().includes(needle)
    );
  }, [q]);

  const onCopy = async (text: string, author: string) => {
    await Clipboard.setStringAsync(`"${text}" — ${author}`);
  };

  return (
    <SafeAreaView style={[styles.safeArea, { backgroundColor: PINK_BG }]}> 
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <ThemedView style={[styles.page, { backgroundColor: PINK_BG }]}> 
          <Sparkle style={{ position: 'absolute', top: 8, left: 8 }} />
          <Sparkle style={{ position: 'absolute', right: 12, bottom: 12 }} size={22} />

          <ThemedView style={{ alignItems: 'center' }}>
            <ThemedText
              type="title"
              style={{ color: PINK_TEXT, fontFamily: 'PressStart2P_400Regular', textTransform: 'uppercase', letterSpacing: 1 }}
            >
              Explore
            </ThemedText>
          </ThemedView>

          <View style={{ gap: 16 }}>
            <ThemedText style={{ color: PINK_TEXT }}>
              Discover tips, docs, and example components.
            </ThemedText>

            <View style={{ gap: 8 }}>
              <ThemedText type="defaultSemiBold" style={{ color: PINK_TEXT }}>Search local quotes</ThemedText>
              <TextInput
                value={q}
                onChangeText={setQ}
                placeholder="Type text or author…"
                placeholderTextColor="#d48aa7"
                style={styles.search}
              />
            </View>

            <Collapsible title="File-based routing">
              <ThemedText>
                This app has two main tabs: <ThemedText type="defaultSemiBold">app/(tabs)/index.tsx</ThemedText> and <ThemedText type="defaultSemiBold">app/(tabs)/explore.tsx</ThemedText>.
              </ThemedText>
              <ThemedText>
                The layout file in <ThemedText type="defaultSemiBold">app/(tabs)/_layout.tsx</ThemedText> sets up the tab navigator.
              </ThemedText>
              <ExternalLink href="https://docs.expo.dev/router/introduction">
                <ThemedText type="link">Learn more</ThemedText>
              </ExternalLink>
            </Collapsible>

            <Collapsible title="Android, iOS, and web support">
              <ThemedText>
                You can open this project on Android, iOS, and the web. To open the web version, press <ThemedText type="defaultSemiBold">w</ThemedText> in the terminal running this project.
              </ThemedText>
            </Collapsible>

            <Collapsible title="Images">
              <ThemedText>
                For static images, you can use the <ThemedText type="defaultSemiBold">@2x</ThemedText> and <ThemedText type="defaultSemiBold">@3x</ThemedText> suffixes to provide files for different screen densities
              </ThemedText>
              <ExternalLink href="https://reactnative.dev/docs/images">
                <ThemedText type="link">Learn more</ThemedText>
              </ExternalLink>
            </Collapsible>

            <Collapsible title="Light and dark mode components">
              <ThemedText>
                This template has light and dark mode support. The <ThemedText type="defaultSemiBold">useColorScheme()</ThemedText> hook lets you inspect the user's current color scheme, and adjust UI colors accordingly.
              </ThemedText>
              <ExternalLink href="https://docs.expo.dev/develop/user-interface/color-themes/">
                <ThemedText type="link">Learn more</ThemedText>
              </ExternalLink>
            </Collapsible>

            <Collapsible title="Animations">
              <ThemedText>
                This template includes an example animated component in <ThemedText type="defaultSemiBold">components/HelloWave.tsx</ThemedText> using <ThemedText type="defaultSemiBold">react-native-reanimated</ThemedText>.
              </ThemedText>
            </Collapsible>

            <ThemedText type="subtitle" style={{ color: PINK_TEXT }}>Local quotes</ThemedText>
            <FlatList
              data={filtered}
              keyExtractor={(item, idx) => `${item.author}-${idx}`}
              scrollEnabled={false}
              ItemSeparatorComponent={() => <View style={{ height: 12 }} />}
              renderItem={({ item }) => (
                <View style={{ gap: 8 }}>
                  <QuoteCard text={item.text} author={item.author} color={PINK_TEXT} pixel />
                  <View style={{ alignSelf: 'flex-end' }}>
                    <Pressable
                      onPress={() => onCopy(item.text, item.author)}
                      style={({ pressed }) => [styles.copyBtn, pressed && { opacity: 0.85 }]}
                      accessibilityRole="button"
                      accessibilityLabel={`Copy ${item.author} quote`}
                    >
                      <ThemedText type="defaultSemiBold" style={{ color: 'white' }}>Copy</ThemedText>
                    </Pressable>
                  </View>
                </View>
              )}
              ListEmptyComponent={<ThemedText style={{ color: PINK_TEXT, opacity: 0.8 }}>No results</ThemedText>}
            />
          </View>
        </ThemedView>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1 },
  scrollContent: { flexGrow: 1 },
  page: {
    alignSelf: 'center',
    width: '100%',
    maxWidth: 720,
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 24,
    gap: 16,
  },
  sparkleEmoji: {
    textShadowColor: 'rgba(0,0,0,0.05)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 2,
  },
  search: {
    borderRadius: 12,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: PINK_TEXT,
    paddingVertical: 10,
    paddingHorizontal: 12,
    color: PINK_TEXT,
    backgroundColor: '#fff0f6',
  },
  copyBtn: {
    backgroundColor: PINK_TEXT,
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 10,
  },
});
