import { create } from "zustand";

type InterfaceState = {
  activeNode: string;
  setActiveNode: (node: string) => void;
};

export const useInterfaceStore = create<InterfaceState>((set) => ({
  activeNode: "Luna AI Hub",
  setActiveNode: (activeNode) => set({ activeNode }),
}));
