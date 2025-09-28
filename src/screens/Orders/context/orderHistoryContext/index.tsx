import React, {useState} from 'react'

const OrderHistoryContext = React.createContext<{
  filterOrderHistory: string | null
  selectedFilter: string
  showModal: boolean
  isShowTimer: boolean
  selectPaymentSource: string
}>({
  filterOrderHistory: 'ALL',
  selectedFilter: 'All',
  showModal: false,
  isShowTimer: false,
  selectPaymentSource: '',
})

const OrderHistoryControlContext = React.createContext<{
  setFilterOrderHistory: (value: string | null) => void
  setSelectedFilter: (value: string) => void
  setShowModal: (value: boolean) => void
  setIsShowTimer: (value: boolean) => void
  setSelectPaymentSource: (value: string) => void
}>({
  setFilterOrderHistory: () => {},
  setSelectedFilter: () => {},
  setShowModal: () => {},
  setIsShowTimer: () => {},
  setSelectPaymentSource: () => {},
})

export function Provider({children}: React.PropsWithChildren<{}>) {
  const [filterOrderHistory, setFilterOrderHistory] = useState<string | null>(
    'ALL',
  )
  const [selectedFilter, setSelectedFilter] = useState('All')
  const [showModal, setShowModal] = useState(false)
  const [isShowTimer, setIsShowTimer] = useState(false)
  const [selectPaymentSource, setSelectPaymentSource] = useState('')

  const state = React.useMemo(
    () => ({
      filterOrderHistory,
      selectedFilter,
      showModal,
      isShowTimer,
      selectPaymentSource,
    }),
    [
      filterOrderHistory,
      selectedFilter,
      showModal,
      isShowTimer,
      selectPaymentSource,
    ],
  )

  const methods = React.useMemo(
    () => ({
      setFilterOrderHistory,
      setSelectedFilter,
      setShowModal,
      setIsShowTimer,
      setSelectPaymentSource,
    }),
    [
      setFilterOrderHistory,
      setSelectedFilter,
      setShowModal,
      setIsShowTimer,
      setSelectPaymentSource,
    ],
  )

  return (
    <OrderHistoryContext.Provider value={state}>
      <OrderHistoryControlContext.Provider value={methods}>
        {children}
      </OrderHistoryControlContext.Provider>
    </OrderHistoryContext.Provider>
  )
}

export function useOrderHistorySelector() {
  return React.useContext(OrderHistoryContext)
}

export function useOrderHistorySelectorControl() {
  return React.useContext(OrderHistoryControlContext)
}
