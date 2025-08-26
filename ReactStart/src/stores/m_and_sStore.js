import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export const useM_and_sStore = create(
    persist((set) => ({
        choice: 'movie',
        setChoice: (newChoice) => set({ choice: newChoice }),
    }), {
        name: 'choice'
    }
    )
)