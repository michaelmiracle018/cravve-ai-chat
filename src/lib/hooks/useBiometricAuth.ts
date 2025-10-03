import * as LocalAuthentication from 'expo-local-authentication'
import {msg} from '@lingui/macro'
import {useLingui} from '@lingui/react'

import {isIOS} from '#/platform/detection'
import * as toast from '#/components/Toast'

export const useBiometrics = () => {
  const {_} = useLingui()

  // const [availableBiometrics, setAvailableBiometrics] = useState(false)

  const enableBiometricAuth = async (): Promise<boolean> => {
    try {
      const isBiometricAvailable = await LocalAuthentication.hasHardwareAsync()
      if (!isBiometricAvailable) {
        toast.show(
          _(msg`Your device does not support biometric authentication.`),
          {type: 'warning'},
        )
        return false
      }

      const result = await LocalAuthentication.authenticateAsync({
        promptMessage: _(msg`Verify your biometrics`),
        cancelLabel: 'Cancel',
        disableDeviceFallback: isIOS ? false : true,
        biometricsSecurityLevel: 'strong',
      })

      if (result.success) {
        return true
      } else {
        toast.show(_(msg`Authentication cancelled.`), {type: 'warning'})

        return false
      }
    } catch (error) {
      toast.show(
        _(msg`An error occurred while enabling biometric authentication.`),
        {type: 'warning'},
      )
      return false
    }
  }

  return {
    enableBiometricAuth,
  }
}
