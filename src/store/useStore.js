import { create } from 'zustand';

export const useStore = create((set) => ({
    currentUser: {
        id: "1",
        username: "testuser",
        avatarUrl: "https://i.pravatar.cc/150?u=1",
        name: "Test User"
    },
    isCreatePostModalOpen: false,
    openCreatePostModal: () => set({ isCreatePostModalOpen: true }),
    closeCreatePostModal: () => set({ isCreatePostModalOpen: false }),
}));
