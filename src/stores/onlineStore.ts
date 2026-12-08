import { create } from 'zustand';

interface OnlineState {
  ids: Set<number>;
  setAll: (ids: number[]) => void;
  add: (id: number) => void;
  remove: (id: number) => void;
}

export const useOnlineStore = create<OnlineState>()((set) => ({
  ids: new Set(),
  setAll: (ids) => set({ ids: new Set(ids) }),
  add: (id) => set((s) => ({ ids: new Set(s.ids).add(id) })),
  remove: (id) =>
    set((s) => {
      const next = new Set(s.ids);
      next.delete(id);
      return { ids: next };
    }),
}));
