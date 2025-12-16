import {type AxiosRequestConfig} from 'axios'

import {type WithdrawalProps} from '#/screens/Wallet/crypto/WithdrawalScreenCrypto'
import {axiosInstance} from '#/api/axiosInstance'
import {
  type AddFundScreenFormSubmitValueProps,
  type CreateNGNAccountFormProps,
  type withdrawalInfoProps,
} from '#/types'

// * GET ALL ACCOUNT BALANCE
export async function serviceGetAccountBalances() {
  try {
    const response = await axiosInstance.get('/account-balance/wallets')
    const {result} = response?.data
    if (result) return result
    return null
  } catch (error) {
    throw error
  }
}

// * GET ALL ACCOUNT BALANCE
export async function serviceWithdrawal({
  walletId,
  paymentId,
  amount,
  pins,
}: withdrawalInfoProps) {
  try {
    const response = await axiosInstance.post(
      `/account-balance/wallets/withdraw/${walletId}/${paymentId}`,
      {amount, pin: pins} as AxiosRequestConfig,
    )
    const {result} = response?.data
    if (result) return result
    return null
  } catch (error) {
    throw error
  }
}

// * GET CALCULATE CHARGES CRYPTO
export async function serviceCalculateChargesCrypto({
  amount,
  currency,
  walletAddressNetwork,
}: {
  amount: string
  currency: string
  walletAddressNetwork: string
}) {
  try {
    const response = await axiosInstance.get(
      '/account-balance/wallets/calculate-crypto-charges',
      {
        params: {
          amount,
          currency,
          walletAddressNetwork,
        },
      },
    )

    const {result} = response.data ?? {}
    return result ?? null
  } catch (error) {
    throw error
  }
}

// * GET CALCULATE CHARGES
export async function serviceCalculateCharges({
  amount,
  paymentId,
}: {
  amount: number
  paymentId: string
}) {
  try {
    const response = await axiosInstance.get(
      `/account-balance/wallets/calculate-charges/${amount}/${paymentId}`,
    )
    const {result} = response?.data
    if (result) return result
    return null
  } catch (error) {
    throw error
  }
}

// * MUTATE MOVE FUND
export async function serviceMoveFund({
  amount,
  fromWalletId,
  toWalletId,
}: {
  fromWalletId: string | undefined
  toWalletId: string | undefined
  amount: number
}) {
  try {
    const response = await axiosInstance.post(
      `/account-balance/wallets/move-funds/${fromWalletId}/${toWalletId}`,
      {amount} as AxiosRequestConfig<number>,
    )
    const {result} = response?.data
    if (result) return result
    return null
  } catch (error) {
    throw error
  }
}

// * GET CALCULATE CHARGES
export async function serviceCreditWallet({
  amount,
  walletId,
  paymentChannel,
  bankCode,
  accountNumber,
  countryCode,
  otp,
  transactionId,
}: AddFundScreenFormSubmitValueProps) {
  try {
    let query, urlParams
    if (paymentChannel) {
      query = {
        paymentChannel,
      }
      urlParams = new URLSearchParams(query).toString()
    }

    const response = await axiosInstance.post(
      `/account-balance/wallets/credit/${walletId}?${urlParams}`,
      {
        otp: otp || '',
        amount,
        transactionId: transactionId || '',
        bankCode: bankCode || '',
        accountNumber: accountNumber || '',
        countryCode: countryCode || '',
      } as AxiosRequestConfig<AddFundScreenFormSubmitValueProps>,
    )
    const {result} = response?.data
    if (result) return result
    return
  } catch (error) {
    throw error
  }
}

// * CREDIT CRYPTO WALLET
export async function serviceCreditCryptoWallet({
  walletId,
  amount,
  walletAddressNetwork,
}: {
  walletId: string
  amount: number
  walletAddressNetwork: string
}) {
  try {
    const response = await axiosInstance.post(
      `/account-balance/wallets/credit/${walletId}`,
      {
        amount,
        walletAddressNetwork: walletAddressNetwork || '',
      },
    )
    const {result} = response?.data
    if (result) return result
  } catch (error) {
    throw error
  }
}

// * WITHDRAW CRYPTO WALLET
export async function serviceCryptoWithdrawal({
  walletId,
  pin,
  amount,
  walletAddress,
  walletAddressNetwork,
}: WithdrawalProps) {
  try {
    const response = await axiosInstance.post(
      `/account-balance/wallets/withdraw-crypto/${walletId}`,
      {
        amount,
        walletAddressNetwork: walletAddressNetwork || '',
        walletAddress,
        pin,
      },
    )
    const {result} = response?.data
    if (result) return result
  } catch (error) {
    throw error
  }
}

// * GET CALCULATE CHARGES
export async function serviceCreditNGNWallet(walletId: string) {
  try {
    const response = await axiosInstance.post(
      `/account-balance/wallets/credit/${walletId}`,
    )
    const {result} = response?.data
    if (result) return result
    return
  } catch (error) {
    throw error
  }
}

export async function serviceGenerateAccount(data: CreateNGNAccountFormProps) {
  try {
    const response = await axiosInstance.post(
      `/account-balance/wallets/generate-account`,
      data,
    )
    const {result} = response?.data
    if (result) return result
    return null
  } catch (error) {
    throw error
  }
}
