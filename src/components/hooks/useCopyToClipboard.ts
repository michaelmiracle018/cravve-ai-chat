/* eslint-disable react-hooks/exhaustive-deps */
import {useCallback, useEffect, useState} from 'react'
import {Platform, ToastAndroid} from 'react-native'
import * as Clipboard from 'expo-clipboard'
import {useLingui} from '@lingui/react'

import * as toast from '#/components/Toast'

/**
 * A custom hook to handle copying text to the device clipboard.
 * It provides a function to trigger the copy and a state to track
 * whether the text was recently copied for visual feedback.
 *
 * @returns {{
 * isCopied: boolean;
 * copy: (text: string, feedbackMessage?: string) => void;
 * }}
 */
const useCopyToClipboard = () => {
  const [isCopied, setIsCopied] = useState(false)
  let timeoutId: number | undefined
  const {_} = useLingui()

  const resetCopiedState = () => {
    setIsCopied(false)
    clearTimeout(timeoutId)
  }

  const showFeedback = (message: string) => {
    const defaultMessage = 'Text copied to clipboard!'
    const finalMessage = message || defaultMessage

    if (Platform.OS === 'android') {
      // Use native Toast for non-blocking feedback on Android
      ToastAndroid.show(finalMessage, ToastAndroid.SHORT)
    } else {
      // For iOS/Web, use state to trigger visual changes in the component
      setIsCopied(true)
      // Automatically reset the state after 2 seconds
      timeoutId = setTimeout(resetCopiedState, 2000) as unknown as number
    }
    toast.show(finalMessage, {
      type: 'success',
    })
  }

  const copyToClipboard = useCallback(
    async (text: string, feedbackMessage?: string) => {
      if (!text) {
        console.error('Copy function called with an empty or null text.')
        return
      }

      resetCopiedState() // Clear any previous timeout/state
      await Clipboard.setStringAsync(text)
      showFeedback(feedbackMessage || '')
    },
    [],
  )

  //   Optional: Clean up the timeout when the component unmounts
  //   This helps prevent memory leaks.
  useEffect(() => {
    return () => {
      clearTimeout(timeoutId)
    }
  }, [])

  return {isCopied, copyToClipboard}
}

export default useCopyToClipboard
