import { create } from "zustand";
interface storeInterface {
  passedCypher: boolean;
  setPassedCypher: (value: boolean) => void;
}
export const useStore = create<storeInterface>((set) => ({
  passedCypher: false,
  setPassedCypher: (value) => set({ passedCypher: value }),
}));
