import {type ReactNode} from 'react'
import {type StyleProp, type ViewProps, type ViewStyle} from 'react-native'
import {type ModalProps as ReactNativeModalProps} from 'react-native-modal'
import {type ValueOf} from 'type-fest'

type AnimationOut = ValueOf<Pick<ReactNativeModalProps, 'animationOut'>>

type ModalProps = ViewProps & {
  /** The presentation style of the modal */
  presentationStyle?:
    | 'fullScreen'
    | 'pageSheet'
    | 'formSheet'
    | 'overFullScreen'

  /** Default ModalProps Provided */
  /** Whether to use the native driver for the backdrop animation */
  useNativeDriverForBackdrop?: boolean

  /** Enum for animation type when modal appears */
  animationIn?: ValueOf<Pick<ReactNativeModalProps, 'animationIn'>>

  /** Duration of the animation when modal appears */
  animationInTiming?: number

  /** Enum for animation type when modal disappears */
  animationOut?: AnimationOut

  /** Duration of the animation when modal disappears */
  animationOutTiming?: number

  /** Duration of the animation delay when modal appears */
  animationInDelay?: number

  /** Whether to avoid keyboard overlap during modal display */
  avoidKeyboard?: boolean

  /** Whether the modal should cover the entire screen */
  coverScreen?: boolean

  /** Whether the modal should have a backdrop */
  hasBackdrop?: boolean

  /** Color of the backdrop */
  backdropColor?: string

  /** Opacity of the backdrop */
  backdropOpacity?: number

  /** Duration of backdrop transition when modal appears */
  backdropTransitionInTiming?: number

  /** Duration of backdrop transition when modal disappears */
  backdropTransitionOutTiming?: number

  /** Custom component to use as the backdrop */
  customBackdrop?: ReactNode

  /** Whether to hide modal content during animations */
  hideModalContentWhileAnimating?: boolean

  /** Whether the modal is visible */
  isVisible?: boolean

  /** Callback when modal has fully appeared */
  onModalShow?: () => void

  /** Callback when modal is about to appear */
  onModalWillShow?: () => void

  /** Callback when modal has fully disappeared */
  onModalHide?: () => void

  /** Callback when modal is about to disappear */
  onModalWillHide?: () => void

  /** Callback when the backdrop is pressed */
  onBackdropPress?: () => void

  /** Callback when the back button is pressed (on Android) */
  onBackButtonPress?: () => void

  /** Whether the status bar should be translucent when the modal is visible */
  statusBarTranslucent?: boolean

  /** List of supported orientations for the modal */
  supportedOrientations?: (
    | 'portrait'
    | 'portrait-upside-down'
    | 'landscape'
    | 'landscape-left'
    | 'landscape-right'
  )[]

  navigationBarTranslucent?: boolean
}

type BackdropProps = {
  /** Style applied to the modal backdrop */
  style: StyleProp<ViewStyle>

  /** Custom backdrop component */
  customBackdrop?: ReactNode

  /** Callback fired when pressing the backdrop */
  onBackdropPress?: () => void

  /** Delay set to animation on enter */
  animationInDelay?: number

  /** Timing of animation on enter */
  animationInTiming?: number

  /** Timing of animation on exit */
  animationOutTiming?: number

  /** Opacity of the backdrop */
  backdropOpacity?: number

  /** Shows backdrop content */
  isBackdropVisible: boolean
}

export default ModalProps
export type {AnimationOut, BackdropProps}
