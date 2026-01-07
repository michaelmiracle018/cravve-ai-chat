import {type ImageSourcePropType} from 'react-native'

import {type CryptoIconProps} from './types'

export const PLACEHOLDER_MAP: Record<
  CryptoIconProps['originSize'],
  ImageSourcePropType
> = {
  128: require('../../../assets/icons/128/placeholder.png'),
}
