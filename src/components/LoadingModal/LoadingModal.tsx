import {Modal, StyleSheet, View} from 'react-native'

import {atoms as a, useTheme} from '#/alf'
import {Loader} from '../Loader'
import {Text} from '../Typography'
import {type LoadingModalProps} from './props'

export default function LoadingModal({
  title = 'Loading...',
  modalVisible = false,
  darkMode = false,
  modalStyle,
  textStyle,
}: LoadingModalProps) {
  const t = useTheme()
  return (
    <Modal
      animationType="fade"
      transparent={true}
      visible={modalVisible}
      statusBarTranslucent={true}
      backdropColor={'#0008'}>
      <View style={[a.flex_1, a.justify_center, a.align_center]}>
        <View
          style={[
            styles.modalView,
            modalStyle,
            a.flex_row,
            a.justify_center,
            a.align_center,
          ]}>
          <Loader size="2xl" style={[{color: t.palette.primary_600}]} />
          <Text style={[a.text_md, darkMode && {color: 'white'}, textStyle]}>
            {title}
          </Text>
        </View>
      </View>
    </Modal>
  )
}

const styles = StyleSheet.create({
  centeredView: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#0008',
  },
  modalView: {
    margin: 20,
    width: 200,
    height: 70,
    borderRadius: 5,
  },
})
