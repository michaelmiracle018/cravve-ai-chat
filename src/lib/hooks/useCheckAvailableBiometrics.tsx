import * as LocalAuthentication from 'expo-local-authentication'
import {msg} from '@lingui/macro'
import {useLingui} from '@lingui/react'

import * as toast from '#/components/Toast'

export function useCheckAvailableBiometrics() {
  const {_} = useLingui()

  const checkAvailableBiometrics = async () => {
    try {
      const savedBiometric = await LocalAuthentication.isEnrolledAsync()
      if (!savedBiometric) {
        toast.show(
          _(msg`No biometric records found. Enable one in your phone settings`),
          {type: 'success'},
        )
        return
      }
      return savedBiometric
    } catch (error) {
      toast.show(_(msg`An error occurred`), {type: 'success'})
    }
  }

  return {checkAvailableBiometrics}
}
