import { create } from 'zustand';

export const useStore = create((set) => ({
  // Auth state
  user: null,
  token: null,
  setUser: (user) => set({ user }),
  setToken: (token) => set({ token }),
  logout: () => set({ user: null, token: null }),

  // Navigation & Filtering
  activeTab: 'all', // 'all', 'adoption', 'marketplace', 'leaderboard'
  selectedSpecies: 'All',
  searchQuery: '',
  setActiveTab: (tab) => set({ activeTab: tab }),
  setSelectedSpecies: (species) => set({ selectedSpecies: species }),
  setSearchQuery: (query) => set({ searchQuery: query }),

  // Modal states
  selectedPet: null,
  isAuthModalOpen: false,
  isCreateModalOpen: false,
  isAdoptModalOpen: false,

  setSelectedPet: (pet) => set({ selectedPet: pet }),
  setIsAuthModalOpen: (open) => set({ isAuthModalOpen: open }),
  setIsCreateModalOpen: (open) => set({ isCreateModalOpen: open }),
  setIsAdoptModalOpen: (open) => set({ isAdoptModalOpen: open }),

  // Notification Toast
  toast: null,
  showToast: (message, type = 'success') => {
    set({ toast: { message, type } });
    setTimeout(() => set({ toast: null }), 4000);
  },
  hideToast: () => set({ toast: null }),
}));
