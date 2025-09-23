import {View} from 'react-native'

import {useTheme} from '#/alf'
import Colors from '#/constants/Colors'
import {Ionicons} from '#/constants/icons'

export default function WarningSign() {
  const t = useTheme()

  return (
    <View
      style={{
        width: 65,
        height: 65,
        borderRadius: 9999,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#fef9c3',
      }}>
      <View
        style={{
          width: 49, // w-16
          height: 49, // h-16
          borderRadius: 9999, // rounded-full
          justifyContent: 'center',
          alignItems: 'center',
          backgroundColor: Colors.warning,
        }}>
        <Ionicons
          name="warning-outline"
          size={24}
          style={[{color: t.palette.white}]}
        />
      </View>
    </View>
  )
}
