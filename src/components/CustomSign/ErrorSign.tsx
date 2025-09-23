import {View} from 'react-native'

import {useTheme} from '#/alf'
import Colors from '#/constants/Colors'
import {Feather} from '#/constants/icons'

export default function ErrorSign() {
  const t = useTheme()

  return (
    <View
      style={{
        width: 65,
        height: 65,
        borderRadius: 9999,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#fee2e2',
      }}>
      <View
        style={{
          width: 49,
          height: 49,
          borderRadius: 9999,
          justifyContent: 'center',
          alignItems: 'center',
          backgroundColor: Colors.danger,
        }}>
        <Feather name="x" size={24} style={[{color: t.palette.white}]} />
      </View>
    </View>
  )
}
