import {create} from 'zustand'

interface Account {
  accountReference: string
  altSpellings: string
  area: string
  createdAt: string
  currency: string
  currencyShortHand: string
  currentBalance: {$numberDecimal: string}
  flagEmoji: string
  id: string
  isActive: boolean
  isBalance: boolean
  previousBalance: {$numberDecimal: string}
  subRegion: string
  symbol: string
  updatedAt: string
  user: string
  walletType: string
  __v: number
  _id: string
}

interface WalletState {
  account: Account | null
  setAccount: (account: Account) => void
  updateBalance: (balance: string) => void

  selectAccountType: 'MAIN_WALLET' | 'TRADING_WALLET' | string
  setSelectAccountType: (type: string) => void

  showBalance: boolean
  setShowBalance: (value: boolean) => void
  toggleBalance: () => void
}

export const useWalletStore = create<WalletState>(set => ({
  account: null,
  setAccount: account => set({account}),
  updateBalance: balance =>
    set(state =>
      state.account
        ? {
            account: {
              ...state.account,
              currentBalance: {$numberDecimal: balance},
            },
          }
        : state,
    ),

  selectAccountType: 'MAIN_WALLET',
  setSelectAccountType: type => set({selectAccountType: type}),

  showBalance: false,
  setShowBalance: value => set({showBalance: value}),
  toggleBalance: () => set(state => ({showBalance: !state.showBalance})),
}))
