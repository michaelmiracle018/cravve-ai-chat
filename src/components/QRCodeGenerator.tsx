import {type ImageSourcePropType, StyleSheet, View} from 'react-native'
import QRSvg from 'react-native-qrcode-svg'
import type React from 'react'

// --- Type Definitions ---
interface QRCodeGeneratorProps {
  /** The value/data to encode in the QR code. This is required. */
  value: string
  /** The size of the QR code (width and height). Defaults to 200. */
  size?: number
  /** The color of the QR code dots. Defaults to '#000000'. */
  color?: string
  /** The color of the background. Defaults to '#ffffff'. */
  backgroundColor?: string

  /** The image source for the logo (e.g., require('./logo.png') or { uri: '...' }). */
  logo?: ImageSourcePropType | string | number

  /** The size of the logo in pixels. Defaults to 40. */
  logoSize?: number
  /** The border radius for the logo. Defaults to 0. */
  logoBorderRadius?: number
  /** Custom style for the surrounding View container. */
  containerStyle?: object
}

const QRCodeGenerator: React.FC<QRCodeGeneratorProps> = ({
  value,
  size = 200,
  color = '#000000',
  backgroundColor = '#ffffff',
  // Destructure the logo as a source
  logo,
  logoSize = 40,
  logoBorderRadius = 0,
  containerStyle,
}) => {
  if (!value) {
    console.error('QRCodeGenerator requires a "value" prop to encode.')
    return (
      <View
        style={[styles.container, containerStyle, {width: size, height: size}]}
      />
    )
  }

  // Determine if a logo is present to set the logo props
  const logoProps = logo
    ? {
        logo: logo, // Now 'logo' is the source (string or ImageSourcePropType)
        logoSize: logoSize,
        logoBackgroundColor: backgroundColor,
        logoBorderRadius: logoBorderRadius,
      }
    : {}

  return (
    <View style={[styles.container, containerStyle]}>
      <QRSvg
        value={value}
        size={size}
        color={color}
        backgroundColor={backgroundColor}
        {...logoProps} // Spread the corrected logo props conditionally
      />
    </View>
  )
}

// --- Styles ---
const styles = StyleSheet.create({
  container: {
    padding: 10,
  },
})

export default QRCodeGenerator
