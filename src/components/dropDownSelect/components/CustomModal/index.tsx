import {type PropsWithChildren, type ReactElement} from 'react'
import {
  KeyboardAvoidingView,
  Modal,
  Platform,
  StyleSheet,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View,
} from 'react-native'
import {useSafeAreaInsets} from 'react-native-safe-area-context'

import {useTheme} from '#/alf'
import type BaseModalProps from '#/types/modalTypes'
import {colors} from '../../styles/colors'
import {type TCustomModalControls} from '../../types/index.types'

// In iOS, `SafeAreaView` does not automatically account on keyboard.
// Therefore, for iOS we need to wrap the content in `KeyboardAvoidingView`.
const ModalContentWrapper = ({children}: PropsWithChildren): ReactElement => {
  return Platform.OS === 'ios' ? (
    <KeyboardAvoidingView style={[{flex: 1}]} behavior="padding">
      {children}
    </KeyboardAvoidingView>
  ) : (
    <>
      <KeyboardAvoidingView style={[{flex: 1}]} behavior="padding">
        {children}
      </KeyboardAvoidingView>
    </>
  )
}

const CustomModal = ({
  isVisible,
  onRequestClose,
  modalControls,
  children,
}: TCustomModalControls & BaseModalProps) => {
  const t = useTheme()
  const insets = useSafeAreaInsets()

  return (
    <Modal
      visible={isVisible}
      testID="react-native-input-select-modal"
      transparent={true}
      animationType="fade"
      {...modalControls?.modalProps}>
      {/*Used to fix the select with search box behavior in iOS*/}
      <ModalContentWrapper>
        <TouchableOpacity
          accessibilityRole="button"
          onPress={onRequestClose}
          style={[
            styles.modalContainer,
            styles.modalBackgroundStyle,
            modalControls?.modalBackgroundStyle,
          ]}
          aria-label="close modal">
          {/* Added this `TouchableWithoutFeedback` wrapper because of the closing modal on expo web */}
          <TouchableWithoutFeedback accessible={false}>
            <View
              style={[
                {paddingBottom: insets.bottom},
                styles.modalOptionsContainer,
                modalControls?.modalOptionsContainerStyle,
                t.atoms.bg,
              ]}
              testID="react-native-input-select-modal-body">
              {children}
            </View>
          </TouchableWithoutFeedback>
        </TouchableOpacity>
      </ModalContentWrapper>
    </Modal>
  )
}

const styles = StyleSheet.create({
  modalContainer: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  modalBackgroundStyle: {backgroundColor: 'rgba(0, 0, 0, 0.6)'},
  modalOptionsContainer: {
    maxHeight: '90%',
    backgroundColor: colors.white,
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    zIndex: 5,
    paddingBottom: 30,
  },
})

export default CustomModal
