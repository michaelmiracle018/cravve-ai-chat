import {useCallback, useState} from 'react'
import {useCameraPermissions} from 'expo-camera'
import * as Haptics from 'expo-haptics'
import * as Linking from 'expo-linking'

export interface ScanResult {
  data: string
}

export function useQrCodeScanner() {
  const [permission, requestPermission] = useCameraPermissions()

  const [scannedData, setScannedData] = useState<string | null>(null)
  const [isScanning, setIsScanning] = useState(false)
  const [isTorchOn, setIsTorchOn] = useState(false) // 🔦 NEW

  const isPermissionLoading = permission == null
  const isPermissionGranted = permission?.granted ?? false

  const vibrate = useCallback(() => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium)
  }, [])

  const requestCameraPermission = useCallback(async () => {
    const perm = await requestPermission()

    if (!perm.granted && !perm.canAskAgain) {
      await Linking.openSettings()
    }

    return perm.granted
  }, [requestPermission])

  const startScanning = useCallback(() => {
    if (!isPermissionGranted) return

    setScannedData(null)
    setIsScanning(true)
  }, [isPermissionGranted])

  // ❌ Close button handler
  const closeScanner = useCallback(() => {
    setIsScanning(false)
    setIsTorchOn(false)
  }, [])

  // 🔦 Flashlight toggle
  const toggleTorch = useCallback(() => {
    setIsTorchOn(prev => !prev)
  }, [])

  const handleBarCodeScanned = useCallback(
    (result: ScanResult) => {
      if (!isScanning) return

      setIsScanning(false)
      setScannedData(result?.data ?? null)
      setIsTorchOn(false)
      vibrate()
    },
    [isScanning, vibrate],
  )

  const scanAgain = useCallback(() => {
    setScannedData(null)
    setIsScanning(true)
  }, [])

  return {
    // permissions
    isPermissionLoading,
    isPermissionGranted,
    requestCameraPermission,

    // scanning
    scannedData,
    isScanning,
    startScanning,
    scanAgain,
    handleBarCodeScanned,

    closeScanner,
    isTorchOn,
    toggleTorch,
  }
}
