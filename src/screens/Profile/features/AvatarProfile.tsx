import {StyleSheet, Text, View} from 'react-native'
import Svg, {Circle, Defs, LinearGradient, Stop} from 'react-native-svg'
import {BlurView} from 'expo-blur'
import type React from 'react'

type AvatarProps = {
  firstName: string
  lastName: string
  size?: number // default 80
}

const gradients = [
  ['#FF6B6B', '#FFD93D'],
  ['#6C5CE7', '#A29BFE'],
  ['#0984E3', '#74B9FF'],
  ['#00B894', '#55EFC4'],
  ['#D63031', '#FF7675'],
  ['#E17055', '#FAB1A0'],
  ['#E84393', '#FD79A8'],
  ['#00CEC9', '#81ECEC'],
  ['#F368E0', '#5F27CD'],
  ['#10AC84', '#1DD1A1'],
  ['#FF9F43', '#FDCB6E'],
]

const Avatar: React.FC<AvatarProps> = ({firstName, lastName, size = 80}) => {
  const initials =
    (firstName?.[0] || '').toUpperCase() + (lastName?.[0] || '').toUpperCase()

  // Pick gradient deterministically
  const index =
    ((firstName.charCodeAt(0) || 0) + (lastName.charCodeAt(0) || 0)) %
    gradients.length
  const [startColor, endColor] = gradients[index]

  return (
    <View
      style={{
        width: size,
        height: size,
        borderRadius: size / 2,
        overflow: 'hidden',
        alignItems: 'center',
        justifyContent: 'center',
      }}>
      {/* Glass blur */}
      <BlurView intensity={70} tint="light" style={StyleSheet.absoluteFill} />

      {/* Gradient tint overlay */}
      <Svg width={size} height={size}>
        <Defs>
          <LinearGradient id="grad" x1="0" y1="0" x2="1" y2="1">
            <Stop offset="0" stopColor={startColor} stopOpacity={0.4} />
            <Stop offset="1" stopColor={endColor} stopOpacity={0.4} />
          </LinearGradient>
        </Defs>
        <Circle
          cx={size / 2}
          cy={size / 2}
          r={size / 2}
          fill="url(#grad)"
          stroke="rgba(255,255,255,0.25)"
          strokeWidth={2}
        />
      </Svg>

      {/* Initials */}
      <Text
        style={[
          styles.text,
          {fontSize: size / 2.4, lineHeight: size, width: size},
        ]}>
        {initials}
      </Text>
    </View>
  )
}

const styles = StyleSheet.create({
  text: {
    position: 'absolute',
    textAlign: 'center',
    color: 'rgba(255,255,255,0.95)',
    fontWeight: '700',
    textShadowColor: 'rgba(0,0,0,0.25)',
    textShadowOffset: {width: 0, height: 2},
    textShadowRadius: 4,
  },
})

export default Avatar
