import { ref } from "vue";

const FAV_KEY = "ng:favorites";
const RECENT_KEY = "ng:recents";

function readStringArray(key: string): string[] {
  try {
    const value = uni.getStorageSync(key);
    return Array.isArray(value) ? value.filter((v): v is string => typeof v === "string") : [];
  } catch {
    return [];
  }
}

function persist(key: string, value: string[]) {
  try {
    uni.setStorageSync(key, value);
  } catch {
    /* ignore */
  }
}

const favorites = ref<string[]>(readStringArray(FAV_KEY));
const recents = ref<string[]>(readStringArray(RECENT_KEY));

export function useLibrary() {
  const isFavorite = (id: string) => favorites.value.includes(id);

  function toggleFavorite(id: string) {
    if (isFavorite(id)) {
      favorites.value = favorites.value.filter((item) => item !== id);
    } else {
      favorites.value = [id, ...favorites.value];
    }
    persist(FAV_KEY, favorites.value);
    return isFavorite(id);
  }

  function removeFavorite(id: string) {
    favorites.value = favorites.value.filter((item) => item !== id);
    persist(FAV_KEY, favorites.value);
  }

  function addRecent(id: string) {
    recents.value = [id, ...recents.value.filter((item) => item !== id)].slice(0, 12);
    persist(RECENT_KEY, recents.value);
  }

  function clearRecents() {
    recents.value = [];
    persist(RECENT_KEY, recents.value);
  }

  return { favorites, recents, isFavorite, toggleFavorite, removeFavorite, addRecent, clearRecents };
}
