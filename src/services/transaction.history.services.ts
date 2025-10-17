import {axiosInstance} from '#/api/axiosInstance'

export async function getAllTransactionHistory({
  status,
  pageParam,
  limit,
  transactionType,
}: {
  status: string
  pageParam: number
  limit: number
  transactionType: string
}) {
  try {
    const response = await axiosInstance.get(
      `/transactions?status=${status}&page=${pageParam}&limit=${limit}&transactionType=${transactionType}`,
    )
    const {result} = response.data
    if (!result) return null

    return result
  } catch (error) {
    throw error
  }
}

export async function getAllTransactionHistoryByCurrency({
  status,
  pageParam,
  limit,
  transactionType,
  currency,
}: {
  status: string
  pageParam: number
  limit: number
  transactionType: string
  currency?: string
}) {
  try {
    const response = await axiosInstance.get(
      `/transactions?status=${status}&page=${pageParam}&limit=${limit}&transactionType=${transactionType}&currency=${currency}`,
    )
    const {result} = response.data
    return result
  } catch (error) {
    throw error
  }
}

export async function serviceGetSpecificTransactionHistory({id}: {id: string}) {
  try {
    const response = await axiosInstance.get(`/transactions/${id}`)
    const {result} = response?.data

    if (result) return result
    return null
  } catch (error) {
    throw error
  }
}

export async function serviceInitiateTransaction({
  amountFigure,
  walletId,
}: {
  amountFigure: number | undefined
  walletId: string
}) {
  const amount = Number(amountFigure)
  try {
    const response = await axiosInstance.post(
      `/account-balance/wallets/credit/initiate-transaction/${walletId}/`,
      {amount},
    )
    const {result} = response?.data

    if (result) return result
    return null
  } catch (error) {
    throw error
  }
}
