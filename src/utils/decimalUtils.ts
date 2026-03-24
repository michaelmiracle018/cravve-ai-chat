import Decimal from 'decimal.js'

import {addCommas} from './addCommas'

export function formatOriginalAmount(
  value: number | string | any,
  decimals = 4,
  separator?: string,
  decimalChar?: string,
) {
  const decimal = new Decimal(value)

  // Limit to max decimals without padding
  let str = decimal.toDecimalPlaces(decimals, Decimal.ROUND_DOWN).toString()

  // Ensure minimum 2 decimals (money rule)
  const [, dec = ''] = str.split('.')
  if (dec.length < 2) {
    str = decimal.toFixed(2)
  }

  return addCommas(str, separator, decimalChar)
}

export function formatOriginalAmountBeforeSubmit(value: number | string) {
  if (value == null) return '0'

  // Ensure input is string and remove commas
  const cleanedValue = String(value).replace(/,/g, '')

  return new Decimal(cleanedValue).toString()
}

export function formatOriginalAmountWithoutComma(
  value: number | string,
  decimals = 4,
) {
  const decimal = new Decimal(value)

  // Limit to max decimals without padding
  let str = decimal.toDecimalPlaces(decimals, Decimal.ROUND_DOWN).toString()

  // Ensure minimum 2 decimals (money rule)
  const [, dec = ''] = str.split('.')
  if (dec.length < 2) {
    str = decimal.toFixed(2)
  }

  return str
}
