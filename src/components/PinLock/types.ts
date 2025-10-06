import {type StyleProp, type ViewStyle} from 'react-native'
import {type AnimatedStyle} from 'react-native-reanimated'

export interface CreatePinProps {
  codeLength: any[]
  keys: string[]
  style: StyleProp<AnimatedStyle<StyleProp<ViewStyle>>>
  setKeys: (value: React.SetStateAction<string[]>) => void
  title?: string
  subTitle?: string
  reset?: () => void
  canGoBackBtn?: boolean
  isLoading?: boolean
}
