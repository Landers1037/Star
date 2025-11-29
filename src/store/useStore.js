import { create } from 'zustand';

export const useStore = create((set) => ({
  is3D: true,
  toggleMode: () => set((state) => ({ is3D: !state.is3D })),
  
  showOrbits: true,
  toggleOrbits: () => set((state) => ({ showOrbits: !state.showOrbits })),
  
  timeScale: 1,
  setTimeScale: (scale) => set({ timeScale: scale }),
  
  isPlaying: true,
  togglePlay: () => set((state) => ({ isPlaying: !state.isPlaying })),
  
  selectedPlanet: null,
  selectPlanet: (name) => set({ selectedPlanet: name }),
  
  currentDate: new Date(),
  setCurrentDate: (date) => set({ currentDate: date }),
  
  // 轨道线样式配置
  orbitStyle: 'solid', // solid, dotted
  setOrbitStyle: (style) => set({ orbitStyle: style }),
}));
