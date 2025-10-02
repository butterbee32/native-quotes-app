import AsyncStorage from '@react-native-async-storage/async-storage';
import type { Quote } from '@/services/quotes';

const FAVORITES_KEY = 'favoritesQuotes';

type Favorite = Quote & { key: string };

function makeKey(q: Quote): string {
  // Create a deterministic key from text+author
  return `${q.text}—${q.author}`;
}

export async function getFavorites(): Promise<Favorite[]> {
  try {
    const raw = await AsyncStorage.getItem(FAVORITES_KEY);
    if (!raw) return [];
    return JSON.parse(raw) as Favorite[];
  } catch {
    return [];
  }
}

export async function isFavorite(q: Quote): Promise<boolean> {
  const key = makeKey(q);
  const favs = await getFavorites();
  return favs.some(f => f.key === key);
}

export async function addFavorite(q: Quote): Promise<void> {
  const key = makeKey(q);
  const favs = await getFavorites();
  if (favs.some(f => f.key === key)) return;
  const next = [{ ...q, key }, ...favs];
  await AsyncStorage.setItem(FAVORITES_KEY, JSON.stringify(next));
}

export async function removeFavorite(q: Quote): Promise<void> {
  const key = makeKey(q);
  const favs = await getFavorites();
  const next = favs.filter(f => f.key !== key);
  await AsyncStorage.setItem(FAVORITES_KEY, JSON.stringify(next));
}

export async function removeFavoriteByKey(key: string): Promise<void> {
  const favs = await getFavorites();
  const next = favs.filter(f => f.key !== key);
  await AsyncStorage.setItem(FAVORITES_KEY, JSON.stringify(next));
}
