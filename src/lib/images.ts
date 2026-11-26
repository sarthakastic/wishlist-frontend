// Curated royalty-free photography from Unsplash (Unsplash License).
const unsplash = (id: string) => `https://images.unsplash.com/photo-${id}`;

export const images = {
  wedding: unsplash("1587271636175-90d58cdad458"),
  rings: unsplash("1515934751635-c81c6bc9a2d8"),
  birthday: unsplash("1530103862676-de8c9debad1d"),
  anniversary: unsplash("1768508949619-c255d2630447"),
  housewarming: unsplash("1618221195710-dd6b41faaea6"),
  babyShower: unsplash("1622290319146-7b63df48a635"),
  graduation: unsplash("1627556704290-2b1f5853ff78"),
  secretSanta: unsplash("1545608444-f045a6db6133"),
  giftRibbon: unsplash("1513201099705-a9746e1e201f"),
  giftGold: unsplash("1674620213535-9b2a2553ef40"),
  travel: unsplash("1590523277543-a94d2e4eb00b"),
  espresso: unsplash("1475296204602-08d15839e95f"),
} as const;

/**
 * The backend has no cover image or occasion type for a wishlist yet, so each
 * one gets a stable gift-themed cover based on its id.
 */
const COVER_ROTATION = [images.giftRibbon, images.rings, images.giftGold] as const;

export function wishlistCover(wishlistId: number) {
  return COVER_ROTATION[wishlistId % COVER_ROTATION.length];
}
