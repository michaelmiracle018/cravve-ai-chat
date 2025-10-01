import * as LocalAuthentication from 'expo-local-authentication'
import {msg} from '@lingui/macro'
import {useLingui} from '@lingui/react'
import {toast} from 'sonner-native'

import {isIOS} from '#/platform/detection'

export const useBiometrics = () => {
  const {_} = useLingui()

  // const [availableBiometrics, setAvailableBiometrics] = useState(false)

  const enableBiometricAuth = async (): Promise<boolean> => {
    try {
      const isBiometricAvailable = await LocalAuthentication.hasHardwareAsync()
      if (!isBiometricAvailable) {
        toast.warning(
          _(msg`Your device does not support biometric authentication.`),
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
        toast.error(_(msg`Authentication cancelled.`))

        return false
      }
    } catch (error) {
      toast.error(
        _(msg`An error occurred while enabling biometric authentication.`),
      )
      return false
    }
  }

  return {
    enableBiometricAuth,
  }
}
