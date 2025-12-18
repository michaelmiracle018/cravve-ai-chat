import React, {type Dispatch, type SetStateAction, useState} from 'react'
export interface ActionProp {
  value: boolean
}

export interface Currency {
  label: string
  value: string
  isFlag: boolean
  id: string | any
  isCrypto: boolean
  name: string
  flagImg: string
}
const QuoteContext = React.createContext<{
  selectQuoteFilter: string
  quoteTradingCurrency: Currency | null
  quoteTargetCurrency: Currency | null
  action: ActionProp
  showModal: boolean
}>({
  selectQuoteFilter: 'All',
  quoteTradingCurrency: null,
  quoteTargetCurrency: null,
  action: {value: false},
  showModal: false,
})

const QuotreControlContext = React.createContext<{
  setSelectQuoteFilter: (value: string) => void
  setQuoteTradingCurrency: (value: Currency | null) => void
  setQuoteTargetCurrency: (value: Currency | null) => void
  setAction: Dispatch<SetStateAction<{value: boolean}>>
  setShowModal: (value: boolean) => void
}>({
  setSelectQuoteFilter: () => {},
  setQuoteTradingCurrency: () => {},
  setQuoteTargetCurrency: () => {},
  setAction: () => {},
  setShowModal: () => {},
})

export function Provider({children}: React.PropsWithChildren<{}>) {
  const [selectQuoteFilter, setSelectQuoteFilter] = useState('All')

  const [quoteTradingCurrency, setQuoteTradingCurrency] =
    useState<Currency | null>(null)
  const [quoteTargetCurrency, setQuoteTargetCurrency] =
    useState<Currency | null>(null)
  const [action, setAction] = useState({value: false})
  const [showModal, setShowModal] = useState(false)

  const state = React.useMemo(
    () => ({
      selectQuoteFilter,
      quoteTradingCurrency,
      quoteTargetCurrency,
      action,
      showModal,
    }),
    [
      selectQuoteFilter,
      quoteTradingCurrency,
      quoteTargetCurrency,
      action,
      showModal,
    ],
  )

  const methods = React.useMemo(
    () => ({
      setSelectQuoteFilter,
      setQuoteTradingCurrency,
      setQuoteTargetCurrency,
      setAction,
      setShowModal,
    }),
    [
      setSelectQuoteFilter,
      setQuoteTradingCurrency,
      setQuoteTargetCurrency,
      setAction,
      setShowModal,
    ],
  )

  return (
    <QuoteContext.Provider value={state}>
      <QuotreControlContext.Provider value={methods}>
        {children}
      </QuotreControlContext.Provider>
    </QuoteContext.Provider>
  )
}

export function useQuoteSelector() {
  return React.useContext(QuoteContext)
}

export function useQuoteSelectorControls() {
  return React.useContext(QuotreControlContext)
}
