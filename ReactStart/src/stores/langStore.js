import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export const useLangStore = create(
    persist((set) => ({
        lang: 'en',
        setLang: (newLang) => set({ lang: newLang }),
    }), {
        name: 'lang'
    }
    )
)