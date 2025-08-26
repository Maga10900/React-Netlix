import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export const useAccessTokenStore = create(
    persist((set) => ({
        accessToken: '',
        setAccessToken: (newToken) => set({ accessToken: newToken }),
    }), {
        name: 'accessToken',
    }
    )
)