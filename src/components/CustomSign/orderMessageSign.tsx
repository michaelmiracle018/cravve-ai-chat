import {View} from 'react-native'
import {Image} from 'expo-image'

import {useTheme} from '#/alf'
import Colors from '#/constants/Colors'
import {Feather, MaterialIcons} from '#/constants/icons'
import {Assets_Images} from '#/constants/images'

const ICON_SIZE = 20
const OrderMessageSuccessSign = () => {
  const t = useTheme()
  return (
    <View
      style={{
        width: 35, // w-10
        height: 35, // h-10
        borderRadius: 9999, // rounded-full
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#dcfce7', // bg-green-100
      }}>
      <View
        style={{
          width: 27, // w-8
          height: 27, // h-8
          borderRadius: 9999, // rounded-full
          justifyContent: 'center',
          alignItems: 'center',
          backgroundColor: Colors.light_green, // dynamic color
        }}>
        <Feather
          name="check"
          size={ICON_SIZE}
          style={[{color: t.palette.white}]}
        />
      </View>
    </View>
  )
}

const OrderMessageApprovedSign = () => {
  const t = useTheme()

  return (
    <View
      style={{
        width: 35, // w-10
        height: 35, // h-10
        borderRadius: 9999, // rounded-full
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#dbeafe',
      }}>
      <View
        style={{
          width: 27, // w-8
          height: 27, // h-8
          borderRadius: 9999, // rounded-full
          justifyContent: 'center',
          alignItems: 'center',
          backgroundColor: Colors.primary, // dynamic color
        }}>
        <Feather
          name="check"
          size={ICON_SIZE}
          style={[{color: t.palette.white}]}
        />
      </View>
    </View>
  )
}

const OrderMessagePendingSign = () => {
  const t = useTheme()
  return (
    <View
      style={{
        width: 35, // w-10
        height: 35, // h-10
        borderRadius: 9999, // rounded-full
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#fef9c3',
      }}>
      <View
        style={{
          width: 27, // w-8
          height: 27, // h-8
          borderRadius: 9999, // rounded-full
          justifyContent: 'center',
          alignItems: 'center',
          backgroundColor: Colors.warning, // dynamic color
        }}>
        <MaterialIcons
          name="pending"
          size={20}
          style={[{color: t.palette.warning_100}]}
        />
      </View>
    </View>
  )
}
const OrderMessageProcessingSign = () => {
  return (
    <View
      style={{
        width: 35, // w-10
        height: 35, // h-10
        borderRadius: 9999, // rounded-full
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#fce7f3',
      }}>
      <View
        style={{
          width: 27, // w-8
          height: 27, // h-8
          borderRadius: 9999, // rounded-full
          justifyContent: 'center',
          alignItems: 'center',
          backgroundColor: Colors.pink_clr, // dynamic color
        }}>
        <Image
          source={Assets_Images.processing}
          style={{tintColor: '#FFF', height: 16, width: 16}}
          accessibilityIgnoresInvertColors
        />
      </View>
    </View>
  )
}

const OrderMessageErrorSign = () => {
  const t = useTheme()

  return (
    <View
      style={{
        width: 35, // w-10
        height: 35, // h-10
        borderRadius: 9999, // rounded-full
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#fee2e2',
      }}>
      <View
        style={{
          width: 27, // w-8
          height: 27, // h-8
          borderRadius: 9999, // rounded-full
          justifyContent: 'center',
          alignItems: 'center',
          backgroundColor: Colors.danger, // dynamic color
        }}>
        <Feather name="x" size={24} style={[{color: t.palette.white}]} />
      </View>
    </View>
  )
}

export {
  OrderMessageApprovedSign,
  OrderMessageErrorSign,
  OrderMessagePendingSign,
  OrderMessageProcessingSign,
  OrderMessageSuccessSign,
}
