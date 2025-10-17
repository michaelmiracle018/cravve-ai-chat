import {type AxiosRequestConfig} from 'axios'

import {axiosInstance} from '#/api/axiosInstance'

export function createOrder(data: any) {
  return axiosInstance.post(`/orders`, data)
}

export async function calculateOrderAmount(data: any) {
  try {
    const response = await axiosInstance.post(
      '/orders/calculate-order-amount',
      data,
    )
    const {result} = response.data
    if (result) return result
    return null
  } catch (error) {
    throw error
  }
}

export async function getAllOrderHistory({status, pageParam}: any) {
  console.log(status, pageParam, 'Hejjj')

  try {
    const response = await axiosInstance.get(
      `/orders?status=${status}&page=${pageParam}&limit=${15}`,
    )
    const {result} = response.data

    return result
  } catch (error) {
    throw error
  }
}

export async function getPendingOrderHistory({status, pageParam}: any) {
  console.log(status, pageParam, 'Hejjj')

  try {
    const response = await axiosInstance.get(
      `/orders?status=${status}&page=${pageParam}&limit=${15}`,
    )
    const {result} = response.data

    return result
  } catch (error) {
    throw error
  }
}

export async function getSingleOrder({orderId}: any) {
  try {
    const response = await axiosInstance.get(`/orders/${orderId}`)
    const {result} = response.data

    return result
  } catch (error) {
    throw error
  }
}

export async function approveOrder({orderId}: any) {
  try {
    const response = await axiosInstance.put(`/orders/approve/${orderId}`)
    const {result} = response.data
    return result
  } catch (error) {
    throw error
  }
}

export async function cancelOrder({orderId}: any) {
  try {
    const response = await axiosInstance.put(`/orders/cancel/${orderId}`)
    const {result} = response.data
    return result
  } catch (error) {
    throw error
  }
}

export async function makeNairaCollection({orderId, currency, amount}: any) {
  try {
    const response = await axiosInstance.get(
      `/orders/collection/${orderId}/${currency}?amount=${amount}`,
    )

    const {result, statusCode} = response.data
    return {result, statusCode}
  } catch (error) {
    throw error
  }
}

export async function makeCedisCollection({
  orderId,
  currency,
  amount,
  accountName,
  accountNumber,
  bankCode,
}: any) {
  return await axiosInstance.get(
    `/orders/collection/${orderId}/${currency}?amount=${amount}&accountName=${accountName}&accountNumber=${accountNumber}&bankCode=${bankCode}`,
  )
}

export async function makeXOFCollection({
  orderId,
  currency,
  amount,
  accountNumber,
  bankCode,
  accountName,
  country,
}: any) {
  return await axiosInstance.get(
    `/orders/collection/${orderId}/${currency}?amount=${amount}&country=${country}&accountNumber=${accountNumber}&bankCode=${bankCode}&accountName=${accountName}`,
  )
}
// CHECK PAYMENT STATUS
export async function checkPaymentStatus(paymentId: string) {
  return await axiosInstance.get(
    `/orders/collection/payment/status/${paymentId}`,
  )
}

export async function makeCedisCollectionPayment({
  orderId,
  currency,
  amount,
  accountName,
  accountNumber,
  bankCode,
  otp,
  reference,
}: any) {
  return await axiosInstance.get(
    `/orders/collection/${orderId}/${currency}?amount=${amount}&accountName=${accountName}&accountNumber=${accountNumber}&bankCode=${bankCode}&otp=${otp}&reference=${reference}`,
  )
}

export async function confirmOrderPayment({
  orderId,
  paymentSource,
  pins: pin,
}: {
  paymentSource: string
  orderId: string
  pins: string
}) {
  try {
    const response = await axiosInstance.put(
      `/orders/confirm-payment/${orderId}/${paymentSource}`,
      {pin},
    )
    const {result} = response.data
    return result
  } catch (error) {
    throw error
  }
}

export async function orderReleaseFund({
  id,
  pins: pin,
}: {
  id: string
  pins: string
}) {
  try {
    const response = await axiosInstance.put(`/orders/release-funds/${id}`, {
      pin,
    })
    const {result} = response.data
    return result
  } catch (error) {
    throw error
  }
}

export async function serviceUpdateSingleOrder({orderId, senderName}: any) {
  try {
    const response = await axiosInstance.put(`/orders/${orderId}`, {
      senderName,
    } as AxiosRequestConfig<any>)
    const {result} = response.data

    return result
  } catch (error) {
    throw error
  }
}
