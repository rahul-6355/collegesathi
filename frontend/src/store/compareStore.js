import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const useCompareStore = create(
  persist(
    (set) => ({
      selectedColleges: [],
      addCollege: (college) =>
        set((state) => {
          if (state.selectedColleges.some((c) => c.id === college.id || c.id === college.id)) {
            return state;
          }
          if (state.selectedColleges.length >= 3) {
            return state; 
          }
          return { selectedColleges: [...state.selectedColleges, college] };
        }),
      removeCollege: (id) =>
        set((state) => ({
          selectedColleges: state.selectedColleges.filter((c) => c.id !== id && c.id !== id),
        })),
      clearCompare: () => set({ selectedColleges: [] }),
    }),
    {
      name: 'college-compare-storage',
    }
  )
);
