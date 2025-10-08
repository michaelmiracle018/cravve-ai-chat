import {axiosInstance} from '#/api/axiosInstance'
import {type MarketGetAllCurrencypairProps} from '#/types'

// * FETCH ALL CURRENCY PAIR MARKET
export async function serviceGetAllCurrencyPairMarket({
  tradingType,
  targetCurrency,
  tradingCurrency,
  pageParam,
}: MarketGetAllCurrencypairProps) {
  try {
    const res = await axiosInstance.get(
      `/currency-pairs/all/markets?tradingType=${tradingType}&tradingCurrency=${tradingCurrency}&targetCurrency=${targetCurrency}&page=${pageParam}&limit=${15}`,
    )
    const {
      result: {data, nextPage},
    } = res.data

    return {data, nextPage}
  } catch (error) {
    throw error
  }
}

// GET ALL CURRECNCY PAIRS
export async function serviceGetAllCurrencyPair({
  selectedItem = 'All',
  pageParam,
}: any) {
  try {
    let query, urlParams
    if (selectedItem === 'All') {
      query = null
    } else {
      query = {
        tradingType: selectedItem.toLowerCase(),
      }
      urlParams = new URLSearchParams(query).toString()
    }
    const response = await axiosInstance.get(
      `/currency-pairs?${urlParams}&page=${pageParam}&limit=${15}`,
    )
    const {
      result: {data, nextPage},
    } = response.data
    return {data, nextPage}
  } catch (error) {
    throw error
  }
}

// * CURRENCY-PAIR / EXCHANGE-RATE
export async function serviceCurrencyPairRate({
  tradingCurrency,
  targetCurrency,
  debouncedFirstRate,
}: any) {
  try {
    const response = await axiosInstance.get(
      `/currency-pairs/exchange-rate?tradingCurrency=${tradingCurrency}&targetCurrency=${targetCurrency}&tradingCurrencyRate=${debouncedFirstRate}`,
    )

    const {result} = response.data
    return result
  } catch (error: any) {
    throw error
  }
}

// * CREATE CURRENCY-PAIRS
export function serviceCreateCurrencyPair(data: any) {
  return axiosInstance.post('/currency-pairs', data)
}

// *  DELETE CURRENCY PAIR
export async function serviceDeleteCurrencyPair(id: string) {
  try {
    const response = await axiosInstance.delete(`/currency-pairs/${id}`)
    const {data} = response
    return data
  } catch (error) {
    throw error
  }
}

// *  ENABLE/DISABLE CURRENCY PAIR
export async function serviceEnableDisableCurrencyPair({
  id,
  action,
}: {
  id: string
  action: string
}) {
  try {
    const response = await axiosInstance.put(
      `/currency-pairs/disable-or-enable/${id}/${action}`,
    )
    const {result} = response.data

    return result
  } catch (error) {
    throw error
  }
}

// *  FETCH SINGLE CURRENCY PAIR
export async function serviceFetchSingleCurrencyPair(id: string) {
  try {
    const response = await axiosInstance.get(`/currency-pairs/${id}`)
    const {data} = response
    if (data) return data?.result
    return null
  } catch (error) {
    throw error
  }
}

// *  UPDATE CURRENCY PAIR
export async function serviceUpdateCurrencyPair({
  id,
  data,
}: {
  id: string
  data: any
}) {
  try {
    const response = await axiosInstance.patch(`/currency-pairs/${id}`, data)
    const {result} = response.data
    return result
  } catch (error) {
    throw error
  }
}

export async function getSingleMarketId(id: string) {
  try {
    const response = await axiosInstance.get(`/currency-pairs/${id}`)
    const {result} = response.data

    return result
  } catch (error) {
    throw error
  }
}
