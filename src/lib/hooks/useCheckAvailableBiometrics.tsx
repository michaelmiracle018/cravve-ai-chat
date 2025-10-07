import * as LocalAuthentication from 'expo-local-authentication'
import {msg} from '@lingui/macro'
import {useLingui} from '@lingui/react'

import * as toast from '#/components/Toast'

export function useCheckAvailableBiometrics() {
  const {_} = useLingui()

  const checkAvailableBiometrics = async () => {
    try {
      // Check if the device supports biometric authentication at all
      const isHardwareAvailable = await LocalAuthentication.hasHardwareAsync()
      if (!isHardwareAvailable) {
        toast.show(
          _(msg`Your device does not support biometric authentication.`),
          {
            type: 'error',
          },
        )
        return false
      }

      // Check if any biometric data is enrolled (fingerprint, face, etc.)
      const isEnrolled = await LocalAuthentication.isEnrolledAsync()
      if (!isEnrolled) {
        toast.show(
          _(
            msg`No biometric records found. Please enable Face ID or Fingerprint in your phone settings.`,
          ),
          {type: 'warning'},
        )
        return false
      }

      return true
    } catch (error) {
      toast.show(_(msg`An error occurred while checking biometrics.`), {
        type: 'error',
      })
      return false
    }
  }

  return {checkAvailableBiometrics}
}
