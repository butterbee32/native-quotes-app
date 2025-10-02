import React from 'react';
import { Platform, StyleSheet, View } from 'react-native';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';

type Props = {
  text: string;
  author?: string;
  color?: string;
  pixel?: boolean;
};

export function QuoteCard({ text, author = 'Unknown', color, pixel = false }: Props) {
  return (
    <ThemedView style={styles.card}>
      <ThemedText
        type="title"
        style={[
          styles.quote,
          pixel && styles.pixel,
          color ? { color } : null,
        ]}
      >
        “{text}”
      </ThemedText>
      <View style={styles.divider} />
      <ThemedText
        type="defaultSemiBold"
        style={[styles.author, pixel && styles.pixel, color ? { color } : null]}
      >
        — {author}
      </ThemedText>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  card: {
    alignSelf: 'center',
    maxWidth: 720,
    width: '100%',
    borderRadius: 16,
    paddingVertical: 24,
    paddingHorizontal: 20,
    gap: 16,
    ...(Platform.OS !== 'web'
      ? {
          // subtle shadow on native
          shadowColor: '#000',
          shadowOpacity: 0.06,
          shadowRadius: 10,
          shadowOffset: { width: 0, height: 4 },
          elevation: 2,
        }
      : {}),
  },
  quote: {
    fontSize: 24,
    lineHeight: 34,
    textAlign: 'center',
  },
  pixel: {
    fontFamily: 'PressStart2P_400Regular',
    letterSpacing: 1,
    textTransform: 'uppercase',
  },
  author: {
    alignSelf: 'flex-end',
    opacity: 0.8,
  },
  divider: {
    height: StyleSheet.hairlineWidth,
    opacity: 0.15,
    backgroundColor: '#888',
  },
});
