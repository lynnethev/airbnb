const WISHLIST_KEY = 'tamoe_wishlist';

export function getWishlist(): Set<string> {
  if (typeof window === 'undefined') return new Set();
  const stored = localStorage.getItem(WISHLIST_KEY);
  return stored ? new Set(JSON.parse(stored)) : new Set();
}

export function saveWishlist(wishlist: Set<string>): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem(WISHLIST_KEY, JSON.stringify([...wishlist]));
}

export function toggleWishlist(id: string): boolean {
  const wishlist = getWishlist();
  const isSaved = wishlist.has(id);
  if (isSaved) {
    wishlist.delete(id);
  } else {
    wishlist.add(id);
  }
  saveWishlist(wishlist);
  return !isSaved; // returns true if now saved, false if removed
}

export function isSaved(id: string): boolean {
  return getWishlist().has(id);
}
