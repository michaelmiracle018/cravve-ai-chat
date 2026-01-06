import {create} from 'zustand'

interface UpdateState {
  isOutdated: boolean
  setOutdated: (value: boolean) => void
}

export const useUpdateAppStore = create<UpdateState>(set => ({
  isOutdated: false,
  setOutdated: value => {
    set({isOutdated: value})
  },
}))
