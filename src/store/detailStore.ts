import { create } from "zustand";

type DetailStore = {
  selectedPokemon: string | null;
  openDetail: (name: string) => void;
  closeDetail: () => void;
};

const useDetailStore = create<DetailStore>((set) => ({
  selectedPokemon: null,
  openDetail: (name) => set({ selectedPokemon: name }),
  closeDetail: () => set({ selectedPokemon: null }),
}));

export default useDetailStore;
