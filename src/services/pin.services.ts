import {axiosInstance} from '#/api/axiosInstance'

export function serviceSetPin(pin: string) {
  return axiosInstance.post('/auth/set-pin', {pin})
}

export function serviceVerifiedPin(pin: string) {
  return axiosInstance.post('/auth/verify-pin', {pin})
}

export function serviceUpdatePin({
  oldPin,
  newPin,
}: {
  oldPin: string
  newPin: string
}) {
  return axiosInstance.put('/auth/change-pin', {oldPin, newPin})
}
