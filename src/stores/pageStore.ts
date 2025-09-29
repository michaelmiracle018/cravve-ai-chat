import {create} from 'zustand'

interface PageState {
  pageName: {
    page: string
    setPage: (value: string) => void
  }
}

export const usePageStore = create<PageState>(set => ({
  pageName: {
    page: 'Home',
    setPage: (value: string) =>
      set(state => ({
        pageName: {
          ...state.pageName,
          page: value,
        },
      })),
  },
}))

// Selector hook for convenience
export const usePage = () => usePageStore(state => state.pageName)
