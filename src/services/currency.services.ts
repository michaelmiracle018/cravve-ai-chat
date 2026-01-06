import {axiosInstance} from '#/api/axiosInstance'

export async function serviceGetCurrencies() {
  try {
    const response = await axiosInstance.get(
      '/currencies/crtypto/get-supported-',
    )
    const {result} = response?.data
    if (result) return result
    return null
  } catch (error) {
    throw error
  }
}
