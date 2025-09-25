import React, {useState} from 'react'

interface TransactionTypeProp {
  select: string
  title: string
}

const TransactionsHistoryContext = React.createContext<{
  filterTransactionsHistory: string
  selectedFilter: string
  selectTransactionType: TransactionTypeProp
}>({
  filterTransactionsHistory: 'SUCCESS',
  selectedFilter: 'Processing',
  selectTransactionType: {select: 'All', title: ''},
})

const TransactionsHistoryControlContext = React.createContext<{
  setFilterTransactionsHistory: (value: string) => void
  setSelectedFilter: (value: string) => void
  setSelectTransactionType: (value: TransactionTypeProp) => void
}>({
  setFilterTransactionsHistory: () => {},
  setSelectedFilter: () => {},
  setSelectTransactionType: () => {},
})

export function Provider({children}: React.PropsWithChildren<{}>) {
  const [filterTransactionsHistory, setFilterTransactionsHistory] =
    useState('SUCCESS')
  const [selectedFilter, setSelectedFilter] = useState('Success')
  const [selectTransactionType, setSelectTransactionType] = useState({
    select: 'All',
    title: '',
  })

  const state = React.useMemo(
    () => ({
      filterTransactionsHistory,
      selectedFilter,
      selectTransactionType,
    }),
    [filterTransactionsHistory, selectedFilter, selectTransactionType],
  )

  const methods = React.useMemo(
    () => ({
      setFilterTransactionsHistory,
      setSelectedFilter,
      setSelectTransactionType,
    }),
    [setFilterTransactionsHistory, setSelectedFilter, setSelectTransactionType],
  )

  return (
    <TransactionsHistoryContext.Provider value={state}>
      <TransactionsHistoryControlContext.Provider value={methods}>
        {children}
      </TransactionsHistoryControlContext.Provider>
    </TransactionsHistoryContext.Provider>
  )
}

export function useTransactionsHistorySelector() {
  return React.useContext(TransactionsHistoryContext)
}

export function useTransactionsHistorySelectorControl() {
  return React.useContext(TransactionsHistoryControlContext)
}
