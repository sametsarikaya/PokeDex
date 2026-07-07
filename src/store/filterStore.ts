import { create } from "zustand";

type FilterStore = {
    search: string;
    selectedTypes: string[];
    favoritesOnly: boolean;
    setSearch: (search: string) => void;
    setSelectedTypes: (types: string[]) => void;
    setFavoritesOnly: (favoritesOnly: boolean) => void;
    };

const useFilterStore = create<FilterStore>((set) => ({
    search: "",
    selectedTypes: [],
    favoritesOnly: false,
    setSearch: (search) => set({ search }),
    setSelectedTypes: (types) => set({ selectedTypes: types }),
    setFavoritesOnly: (favoritesOnly) => set({ favoritesOnly }),
}));

export default useFilterStore;