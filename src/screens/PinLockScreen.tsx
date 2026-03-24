import {View} from 'react-native'

import {useTheme} from '#/alf'
import * as Layout from '#/components/Layout'
import VerifyPin from './Security/VerifyPin'

export default function PinLockScreen() {
  const t = useTheme()

  return (
    <Layout.Screen testID="HomeScreen" style={[t.atoms.bg]}>
      <View>
        <VerifyPin setSwitchToPin={() => {}} />
      </View>
    </Layout.Screen>
  )
}
