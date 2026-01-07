import {type JSX} from 'react'
import {Image, type ImageSourcePropType} from 'react-native'

import {icons} from './iconsMap'
import {PLACEHOLDER_MAP} from './placeholder'
import {type CryptoIconProps} from './types'

/**
 * CryptoIcon component to display cryptocurrency icons.
 *
 * @param {CryptoIconProps} props - Properties for the CryptoIcon component.
 * @returns {JSX.Element} The rendered CryptoIcon component.
 */
const CryptoIcon = ({
  symbol,
  size = 32,
  style,
  originSize = 128,
}: CryptoIconProps): JSX.Element => {
  const icon: ImageSourcePropType =
    icons[originSize as CryptoIconProps['originSize']][
      symbol.toLowerCase() as keyof (typeof icons)[CryptoIconProps['originSize']]
    ]
  if (!icon)
    return (
      <Image
        source={PLACEHOLDER_MAP[originSize]}
        style={[{width: size, height: size, resizeMode: 'contain'}, style]}
        accessibilityIgnoresInvertColors={true}
      />
    )

  return (
    <Image
      source={icon}
      style={[{width: size, height: size, resizeMode: 'contain'}, style]}
      accessibilityIgnoresInvertColors={true}
    />
  )
}

export {CryptoIcon}
export type {CryptoIconProps}
