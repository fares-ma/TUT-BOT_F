import React, { useCallback, useState, createContext, useContext } from 'react';
import { landmarks as initialLandmarks, userData } from '../data/mockData';
export type Landmark = (typeof initialLandmarks)[number];
interface ToastMessage {
  id: number;
  text: string;
  type: 'favorite-add' | 'favorite-remove' | 'wishlist-add' | 'wishlist-remove';
  landmark?: Landmark;
}
interface UserCollectionsContextValue {
  favorites: Landmark[];
  wishlist: Landmark[];
  isFavorite: (id: string) => boolean;
  isInWishlist: (id: string) => boolean;
  toggleFavorite: (landmark: Landmark) => void;
  toggleWishlist: (landmark: Landmark) => void;
  toasts: ToastMessage[];
}
const UserCollectionsContext = createContext<
  UserCollectionsContextValue | undefined>(
  undefined);
export function UserCollectionsProvider({ children }: {children: ReactNode;}) {
  const [favorites, setFavorites] = useState<Landmark[]>(userData.favorites);
  const [wishlist, setWishlist] = useState<Landmark[]>(userData.wishlist);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);
  const pushToast = useCallback(
    (text: string, type: ToastMessage['type'], landmark?: Landmark) => {
      const id = Date.now() + Math.random();
      setToasts((prev) => [
      ...prev,
      {
        id,
        text,
        type,
        landmark
      }]
      );
      setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
      }, 4000); // slightly longer for undo
    },
    []
  );
  const isFavorite = useCallback(
    (id: string) => favorites.some((l) => l.id === id),
    [favorites]
  );
  const isInWishlist = useCallback(
    (id: string) => wishlist.some((l) => l.id === id),
    [wishlist]
  );
  const toggleFavorite = useCallback(
    (landmark: Landmark) => {
      setFavorites((prev) => {
        const exists = prev.some((l) => l.id === landmark.id);
        if (exists) {
          pushToast(`Removed from Favorites`, 'favorite-remove', landmark);
          return prev.filter((l) => l.id !== landmark.id);
        }
        pushToast(`Added to Favorites`, 'favorite-add', landmark);
        return [...prev, landmark];
      });
    },
    [pushToast]
  );
  const toggleWishlist = useCallback(
    (landmark: Landmark) => {
      setWishlist((prev) => {
        const exists = prev.some((l) => l.id === landmark.id);
        if (exists) {
          pushToast(`Removed from Wishlist`, 'wishlist-remove', landmark);
          return prev.filter((l) => l.id !== landmark.id);
        }
        pushToast(`Added to Wishlist`, 'wishlist-add', landmark);
        return [...prev, landmark];
      });
    },
    [pushToast]
  );
  return (
    <UserCollectionsContext.Provider
      value={{
        favorites,
        wishlist,
        isFavorite,
        isInWishlist,
        toggleFavorite,
        toggleWishlist,
        toasts
      }}>
      
      {children}
    </UserCollectionsContext.Provider>);

}
export function useUserCollections() {
  const ctx = useContext(UserCollectionsContext);
  if (!ctx)
  throw new Error(
    'useUserCollections must be used within UserCollectionsProvider'
  );
  return ctx;
}