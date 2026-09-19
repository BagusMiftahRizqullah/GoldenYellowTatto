/**
 * Mengacak array secara deterministik. Seed yang sama selalu menghasilkan
 * urutan yang sama, sehingga pagination tidak melompat atau menduplikasi item.
 */
export function seededShuffle<T>(items: readonly T[], seed: string): T[] {
  const random = createRandom(seed);
  const shuffled = [...items];

  for (let index = shuffled.length - 1; index > 0; index -= 1) {
    const target = Math.floor(random() * (index + 1));
    [shuffled[index], shuffled[target]] = [shuffled[target], shuffled[index]];
  }

  return shuffled;
}

/** Jumlah item terbesar yang tampil sekaligus di landing page (satu halaman mobile). */
export const CATEGORY_SPREAD_WINDOW = 6;

/**
 * Mengacak item secara deterministik dengan sebaran kategori:
 * - `spread` item berurutan tidak pernah berkategori sama (selama jumlah kategori
 *   yang masih punya item >= spread), sehingga setiap grup yang tampil berisi
 *   kategori yang berbeda.
 * - Kategori dipilih bergiliran (yang paling jarang muncul lebih dulu), jadi seluruh
 *   kategori terwakili sebelum kategori mana pun muncul untuk kedua kalinya.
 * Seed yang sama selalu menghasilkan urutan yang sama, sehingga pagination stabil.
 */
export function seededShuffleByCategory<T>(
  items: readonly T[],
  getCategoryKey: (item: T) => string,
  seed: string,
  spread: number = CATEGORY_SPREAD_WINDOW,
): T[] {
  const random = createRandom(seed);
  const groups = new Map<string, T[]>();

  // Urutan di dalam tiap kategori sudah teracak lewat seededShuffle.
  for (const item of seededShuffle(items, seed)) {
    const key = getCategoryKey(item);
    const group = groups.get(key);
    if (group) group.push(item);
    else groups.set(key, [item]);
  }

  const pickedCount = new Map<string, number>();
  const recentKeys: string[] = [];
  const result: T[] = [];
  const keepRecent = Math.max(0, Math.min(spread, groups.size) - 1);

  while (result.length < items.length) {
    const available = [...groups.entries()].filter(([, list]) => list.length > 0);
    // Kalau sisa kategori lebih sedikit dari `spread`, pengulangan tak terhindarkan.
    const fresh = available.filter(([key]) => !recentKeys.includes(key));
    const candidates = fresh.length > 0 ? fresh : available;

    const fewestPicked = Math.min(...candidates.map(([key]) => pickedCount.get(key) ?? 0));
    const leastUsed = candidates.filter(([key]) => (pickedCount.get(key) ?? 0) === fewestPicked);
    const [chosenKey, chosenList] = leastUsed[Math.floor(random() * leastUsed.length)];

    result.push(chosenList.pop() as T);
    pickedCount.set(chosenKey, (pickedCount.get(chosenKey) ?? 0) + 1);
    recentKeys.push(chosenKey);
    if (recentKeys.length > keepRecent) recentKeys.shift();
  }

  return result;
}

/** Kunci kategori item portfolio: relasi baru dulu, lalu string kategori lama. */
export function portfolioCategoryKey(item: {
  categoryId?: string | null;
  category?: string | null;
}): string {
  return item.categoryId ?? `legacy:${item.category ?? ""}`;
}

function createRandom(seed: string): () => number {
  let state = hashSeed(seed);

  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let value = state;
    value = Math.imul(value ^ (value >>> 15), value | 1);
    value ^= value + Math.imul(value ^ (value >>> 7), value | 61);
    return ((value ^ (value >>> 14)) >>> 0) / 4294967296;
  };
}

export function createShuffleSeed(): string {
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
}

function hashSeed(seed: string): number {
  let hash = 2166136261;

  for (let index = 0; index < seed.length; index += 1) {
    hash ^= seed.charCodeAt(index);
    hash = Math.imul(hash, 16777619);
  }

  return hash >>> 0;
}
