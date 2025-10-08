import {axiosInstance} from '#/api/axiosInstance'

// * GET SINGLE PAYMENT DETAILS
export async function serviceGetAllPaymentDetails(search: string) {
  try {
    let query, urlParams
    if (search) {
      query = {
        bankName: search,
        currency: search,
        accountNumber: search,
        country: search,
        paymentType: search,
      }
      urlParams = new URLSearchParams(query).toString()
    }
    console.log(urlParams, 'URLPARAMS')

    const response = await axiosInstance.get(
      `/payment-details/filter/any-matched?${urlParams || ''}`,
    )
    const {result} = response.data

    if (result) return result
    return []
  } catch (error) {
    throw error
  }
}

// *  GET ALL PAYMENT DETAILS TO DISPLAY FOR USER TO SELECT
export async function getAllBankData({currency}: any) {
  try {
    const response = await axiosInstance.get(
      `/payment-details/banks?currency=${currency}`,
    )
    const {result} = response.data
    if (result) return result
    return null
  } catch (error) {
    throw error
  }
}

// *  VALIDATE PAYMENT DETAILS SELECTED
export function validatePaymentDetails({
  accountNumber,
  bankCode,
  currency,
}: any) {
  return axiosInstance.get(
    `/payment-details/validate/account?accountNumber=${accountNumber}&bankCode=${bankCode}&currency=${currency}`,
  )
}

// *  POST PAYMENT DETAILS
export function servicePostPaymentDetails(data: any) {
  return axiosInstance.post(`/payment-details`, data)
}

// * DELETE PAYMENT DETAILS
export function serviceDeletePaymentDetails(paymentId: string) {
  return axiosInstance.delete(`/payment-details/${paymentId}`)
}

// * FILTER PAYMENT DETAILS BY TRADE TYPE
export async function serviceFilterPaymentDetails({
  tradingCurrency,
  targetCurrency,
}: any) {
  console.log(tradingCurrency, targetCurrency, 'PAYYY')

  try {
    const currencyPair = `${tradingCurrency}-${targetCurrency}`
    const response = await axiosInstance.get(
      `/payment-details/filter/trading-type/${currencyPair}`,
    )

    const {result} = response.data
    console.log(result, 'PAYMENT')

    return result
  } catch (error) {
    throw error
  }
}

// * FILTER PAYMENT DETAILS BY TRADE TYPE
export async function serviceExactMatchFilterPaymentDetails(
  currencyName: string,
) {
  try {
    const response = await axiosInstance.get(
      `/payment-details/filter/exact-matched?currency=${currencyName}`,
    )
    const {result} = response.data
    return result
  } catch (error) {
    throw error
  }
}
