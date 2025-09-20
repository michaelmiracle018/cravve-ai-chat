import React, {useState} from 'react'

// import { useNonReactiveCallback } from "#/lib/hooks/useNonReactiveCallback

const MarketContext = React.createContext<{
  marketTradingCurrency: any | null
  marketTargetCurrency: any | null
}>({
  marketTradingCurrency: null,
  marketTargetCurrency: null,
})

const MarketControlContext = React.createContext<{
  setMarketTradingCurrency: (value: any | null) => void
  setMarketTargetCurrency: (value: any | null) => void
}>({
  setMarketTradingCurrency: () => {},
  setMarketTargetCurrency: () => {},
})

export function Provider({children}: React.PropsWithChildren<{}>) {
  const [marketTradingCurrency, setMarketTradingCurrency] = useState<
    any | null
  >(null)
  const [marketTargetCurrency, setMarketTargetCurrency] = useState<any | null>(
    null,
  )

  const state = React.useMemo(
    () => ({
      marketTradingCurrency,
      marketTargetCurrency,
    }),
    [marketTradingCurrency, marketTargetCurrency],
  )

  const methods = React.useMemo(
    () => ({
      setMarketTradingCurrency,
      setMarketTargetCurrency,
    }),
    [setMarketTargetCurrency, setMarketTradingCurrency],
  )

  return (
    <MarketContext.Provider value={state}>
      <MarketControlContext.Provider value={methods}>
        {children}
      </MarketControlContext.Provider>
    </MarketContext.Provider>
  )
}

export function useMarketSelector() {
  return React.useContext(MarketContext)
}

export function useMarketSelectorControls() {
  return React.useContext(MarketControlContext)
}
