import { create } from "zustand";
import { persist } from "zustand/middleware";

type FavoriteStore = {
  favorites: string[];
  toggleFavorite: (name: string) => void;
};

const useFavoriteStore = create<FavoriteStore>()(
  persist(
    (set, get) => ({
      favorites: [],
      toggleFavorite: (name) => {
        const { favorites } = get();
        set({
          favorites: favorites.includes(name)
            ? favorites.filter((n) => n !== name)
            : [...favorites, name],
        });
      },
    }),
    { name: "pokemon-favorites" },
  ),
);

export default useFavoriteStore;
