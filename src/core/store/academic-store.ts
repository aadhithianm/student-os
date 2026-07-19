import { create } from 'zustand';

interface AcademicState {
  activeTermId: string | null;
  setActiveTerm: (termId: string) => void;
}

export const useAcademicStore = create<AcademicState>()((set) => ({
  activeTermId: "sem4",
  setActiveTerm: (termId) => set({ activeTermId: termId }),
}));
