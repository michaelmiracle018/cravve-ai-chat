import {create} from 'zustand'

interface WalletState {
  // 🔹 Account type
  selectAccountType: 'MAIN_WALLET' | 'TRADING_WALLET' | string
  setSelectAccountType: (type: string) => void

  // 🔹 Show/hide balance
  showBalance: boolean
  setShowBalance: (value: boolean) => void
  toggleBalance: () => void
}

export const useWalletStore = create<WalletState>(set => ({
  selectAccountType: 'MAIN_WALLET',
  setSelectAccountType: type => set({selectAccountType: type}),

  showBalance: false,
  setShowBalance: value => set({showBalance: value}),
  toggleBalance: () => set(state => ({showBalance: !state.showBalance})),
}))
