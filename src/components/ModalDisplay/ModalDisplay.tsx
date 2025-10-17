/* eslint-disable react/display-name */
import React from 'react'
import {View} from 'react-native'
import Modal from 'react-native-modal'

import {useTheme} from '#/alf'
import type BaseModalProps from '#/types/modalTypes'

const ModalDisplay = React.forwardRef<
  React.ElementRef<typeof Modal>,
  BaseModalProps
>(
  (
    {
      isVisible,
      onBackdropPress,
      onBackButtonPress,
      onModalHide,
      onModalShow,
      animationInTiming = 200,
      animationOutTiming = 200,
      useNativeDriver = true,
      useNativeDriverForBackdrop = true,
      hideModalContentWhileAnimating = false,
      backdropOpacity = 0.4,
      backdropColor,
      swipeDirection,
      swipeThreshold,
      onSwipeComplete,
      avoidKeyboard = false,
      propagateSwipe = false,
      statusBarTranslucent = true,
      deviceHeight,
      deviceWidth,
      style,
      children,
      backdropTransitionInTiming = 200,
      backdropTransitionOutTiming = 200,
      enableBottomSheet = false,
      fullscreen,
      hasBackdrop = true,
      coverScreen = true,
      animationIn = 'fadeInUp',
      animationOut = 'slideOutDown',
    },
    ref,
  ) => {
    const t = useTheme()
    return (
      <Modal
        ref={ref}
        isVisible={isVisible}
        onBackdropPress={onBackdropPress}
        onBackButtonPress={onBackButtonPress}
        onModalHide={onModalHide}
        onModalShow={onModalShow}
        animationIn={animationIn}
        animationOut={animationOut}
        animationInTiming={animationInTiming}
        animationOutTiming={animationOutTiming}
        useNativeDriver={useNativeDriver}
        useNativeDriverForBackdrop={useNativeDriverForBackdrop}
        hideModalContentWhileAnimating={hideModalContentWhileAnimating}
        backdropOpacity={backdropOpacity}
        backdropColor={backdropColor}
        swipeDirection={swipeDirection}
        swipeThreshold={swipeThreshold}
        onSwipeComplete={onSwipeComplete}
        avoidKeyboard={avoidKeyboard}
        propagateSwipe={propagateSwipe}
        statusBarTranslucent={statusBarTranslucent}
        deviceHeight={deviceHeight}
        hasBackdrop={hasBackdrop}
        coverScreen={coverScreen}
        deviceWidth={deviceWidth}
        backdropTransitionInTiming={backdropTransitionInTiming}
        backdropTransitionOutTiming={backdropTransitionOutTiming}
        style={[style, enableBottomSheet || fullscreen ? {margin: 0} : {}]}>
        <View
          style={{
            flex: 1,
            justifyContent: enableBottomSheet ? 'flex-end' : 'center',
            alignItems: enableBottomSheet ? 'flex-end' : 'center',
          }}>
          <View
            style={[
              t.atoms.bg,
              t.atoms.border_contrast_low,
              {
                borderRadius: 16,
                borderWidth: 1,
                shadowColor: '#000', // theme "shadow-foreground"
                shadowOpacity: 0.05,
                shadowRadius: 8,
                shadowOffset: {width: 0, height: 2},
                width: '100%',
                height: fullscreen ? '100%' : undefined,
              },
            ]}>
            {children}
          </View>
        </View>
      </Modal>
    )
  },
)

export default ModalDisplay
