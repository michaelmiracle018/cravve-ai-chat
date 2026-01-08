import React from 'react'
import {
  ActivityIndicator,
  Linking,
  Pressable,
  StyleSheet,
  View,
} from 'react-native'
import {CameraView, useCameraPermissions} from 'expo-camera'
import {Feather, Ionicons} from '@expo/vector-icons'

import {atoms as a, useTheme} from '#/alf'
import {Button, ButtonText} from '#/components/Button'
import {Text} from '#/components/Typography'
import {useMagicModal} from '../components/MagicModalProvider'

const FRAME_SIZE = 260
const CORNER_SIZE = 32
const CORNER_WIDTH = 4

export function QrScannerMagicModal() {
  const t = useTheme()
  const modal = useMagicModal<{data: string} | null>()

  const [permission, requestPermission] = useCameraPermissions()
  const [torch, setTorch] = React.useState(false)
  const scannedRef = React.useRef(false)

  function close(result: {data: string} | null = null) {
    modal.hide(result)
  }

  function onScan({data}: {data: string}) {
    if (scannedRef.current) return
    scannedRef.current = true
    close({data})
  }

  // 1. Permission is still loading
  if (!permission) {
    return (
      <View
        style={[
          a.flex_1,
          a.justify_center,
          a.align_center,
          {backgroundColor: t.palette.black},
        ]}>
        <ActivityIndicator color="white" />
      </View>
    )
  }

  // 2. Permission denied (Logic for Settings vs. Requesting)
  if (!permission.granted) {
    return (
      <View
        style={[
          a.flex_1,
          a.justify_center,
          a.align_center,
          {backgroundColor: t.palette.black, padding: 24},
        ]}>
        <Text
          style={[
            a.text_lg,
            a.text_center,
            {color: t.palette.white, marginBottom: 20},
          ]}>
          {permission.canAskAgain
            ? 'Camera access is required to scan QR codes.'
            : 'Camera access is permanently denied. Please enable it in your system settings to scan codes.'}
        </Text>

        {permission.canAskAgain ? (
          <Button
            label="Grant Permission"
            color="primary"
            size="large"
            onPress={requestPermission}>
            <ButtonText
              style={[a.text_md, a.font_bold, {color: t.palette.white}]}>
              Grant Permission
            </ButtonText>
          </Button>
        ) : (
          <Button
            label="Open Settings"
            color="primary"
            size="large"
            onPress={() => Linking.openSettings()}>
            <ButtonText
              style={[a.text_md, a.font_bold, {color: t.palette.white}]}>
              Open Settings
            </ButtonText>
          </Button>
        )}

        <Button
          label="Cancel"
          variant="ghost"
          size="large"
          style={[a.mt_xl]}
          onPress={() => close(null)}>
          <ButtonText style={[{color: t.palette.white}]}>Cancel</ButtonText>
        </Button>
      </View>
    )
  }

  // 3. Permission granted - Show Camera
  return (
    <View style={[a.flex_1, {backgroundColor: t.palette.black}]}>
      <CameraView
        style={StyleSheet.absoluteFill}
        enableTorch={torch}
        barcodeScannerSettings={{barcodeTypes: ['qr']}}
        onBarcodeScanned={onScan}
      />

      {/* TOP BAR */}
      <View
        style={[
          a.absolute,
          a.flex_row,
          a.align_center,
          a.justify_between,
          {top: 50, left: 20, right: 20, zIndex: 1},
        ]}>
        <Pressable accessibilityRole="button" onPress={() => close(null)}>
          <Ionicons name="arrow-back" size={24} color="white" />
        </Pressable>

        <Text style={[a.text_xl, a.font_bold, {color: t.palette.white}]}>
          Scan QR code
        </Text>

        <View style={{width: 24}} />
      </View>

      {/* SCAN FRAME */}
      <View style={[a.flex_1, a.justify_center, a.align_center]}>
        <View style={{width: FRAME_SIZE, height: FRAME_SIZE}}>
          <Corner position="topLeft" />
          <Corner position="topRight" />
          <Corner position="bottomLeft" />
          <Corner position="bottomRight" />
        </View>
      </View>

      {/* BOTTOM ACTIONS */}
      <View
        style={[
          a.absolute,
          a.flex_row,
          a.justify_between,
          {bottom: 50, left: 60, right: 60, zIndex: 1},
        ]}>
        <Pressable
          accessibilityRole="button"
          onPress={() => setTorch(v => !v)}
          style={[
            a.p_md,
            {backgroundColor: 'rgba(0,0,0,0.5)', borderRadius: 100},
          ]}>
          <Feather name={torch ? 'zap-off' : 'zap'} size={26} color="white" />
        </Pressable>

        <Pressable
          accessibilityRole="button"
          onPress={() => close(null)}
          style={[
            a.p_md,
            {backgroundColor: 'rgba(0,0,0,0.5)', borderRadius: 100},
          ]}>
          <Feather name="x" size={28} color="white" />
        </Pressable>
      </View>
    </View>
  )
}

/* ───────── Corner Component ───────── */
function Corner({
  position,
}: {
  position: 'topLeft' | 'topRight' | 'bottomLeft' | 'bottomRight'
}) {
  const t = useTheme()
  const styleMap = {
    topLeft: styles.topLeft,
    topRight: styles.topRight,
    bottomLeft: styles.bottomLeft,
    bottomRight: styles.bottomRight,
  }

  return (
    <View
      style={[
        a.absolute,
        {
          width: CORNER_SIZE,
          height: CORNER_SIZE,
          borderColor: t.palette.white,
        },
        styleMap[position],
      ]}
    />
  )
}

const styles = StyleSheet.create({
  topLeft: {
    top: 0,
    left: 0,
    borderLeftWidth: CORNER_WIDTH,
    borderTopWidth: CORNER_WIDTH,
    borderTopLeftRadius: 12,
  },
  topRight: {
    top: 0,
    right: 0,
    borderRightWidth: CORNER_WIDTH,
    borderTopWidth: CORNER_WIDTH,
    borderTopRightRadius: 12,
  },
  bottomLeft: {
    bottom: 0,
    left: 0,
    borderLeftWidth: CORNER_WIDTH,
    borderBottomWidth: CORNER_WIDTH,
    borderBottomLeftRadius: 12,
  },
  bottomRight: {
    bottom: 0,
    right: 0,
    borderRightWidth: CORNER_WIDTH,
    borderBottomWidth: CORNER_WIDTH,
    borderBottomRightRadius: 12,
  },
})
