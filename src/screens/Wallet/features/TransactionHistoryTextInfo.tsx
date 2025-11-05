import {TouchableOpacity, View, type ViewStyle} from 'react-native'
import * as Clipboard from 'expo-clipboard'
import {msg} from '@lingui/macro'
import {useLingui} from '@lingui/react'

import {atoms as a, useTheme} from '#/alf'
import * as toast from '#/components/Toast'
import {Text} from '#/components/Typography'
import {truncateString} from '#/utils/truncateString'

export default function TransactionHistoryTextInfo({
  currency,
  text,
  title,
  withCurrency,
  style,
  canCopyText = false,
  isTruncate = false,
}: {
  currency?: string
  text?: number | string | any
  title?: string
  withCurrency?: boolean
  style?: ViewStyle | any
  canCopyText?: boolean
  isTruncate?: boolean
}) {
  const {_} = useLingui()
  const t = useTheme()

  const copyToClipboard = async (data: any) => {
    await Clipboard.setStringAsync(data)
    const copied = await Clipboard.getStringAsync()
    if (copied) {
      toast.api.dismiss()
      toast.show(_(msg`Text copied to clipboard`), {type: 'success'})
    }
  }

  return (
    <View style={[a.mt_lg, style]}>
      {withCurrency ? (
        <View style={[a.flex_col, a.justify_start, a.align_start, a.gap_sm]}>
          <Text
            style={[
              a.font_normal,
              a.text_md,
              a.flex_wrap,
              a.flex_shrink,
              {width: 160},
            ]} // w-40 ≈ 160
            numberOfLines={4}
            ellipsizeMode="clip">
            {title}
          </Text>
          <View style={[a.flex_row, a.align_start, a.gap_sm]}>
            <Text
              style={[a.font_bold, a.text_md, a.flex_wrap, a.flex_shrink]}
              numberOfLines={4}
              ellipsizeMode="clip">
              {text}
            </Text>
            <Text
              style={[a.font_bold, a.text_md, a.flex_wrap, a.flex_shrink]}
              numberOfLines={4}
              ellipsizeMode="clip">
              {currency}
            </Text>
          </View>
        </View>
      ) : canCopyText ? (
        <View
          style={[
            a.flex_col,
            a.justify_start,
            a.align_start,
            a.mt_sm,
            a.gap_sm,
          ]}>
          <Text
            style={[a.font_normal, a.text_md, a.flex_wrap, a.flex_shrink]}
            numberOfLines={4}
            ellipsizeMode="clip">
            {title}
          </Text>
          <TouchableOpacity
            accessibilityRole="button"
            onPress={() => copyToClipboard(text)}>
            <Text
              style={[
                a.text_md,
                a.font_bold,
                a.px_xs,
                a.rounded_2xs,
                a.py_xs,
                {
                  borderWidth: 1,
                  color: t.palette.primary_500,
                  borderColor: t.palette.contrast_100,
                  borderStyle: 'dashed',
                },
              ]}
              numberOfLines={3}
              ellipsizeMode="clip">
              {isTruncate ? text : truncateString(text, 30)}
            </Text>
          </TouchableOpacity>
        </View>
      ) : (
        <View
          style={[
            a.flex_col,
            a.justify_start,
            a.align_start,
            a.mt_sm,
            a.gap_sm,
          ]}>
          <Text
            style={[a.font_normal, a.text_md, a.flex_wrap, a.flex_shrink]}
            numberOfLines={4}
            ellipsizeMode="clip">
            {title}
          </Text>
          <Text
            style={[a.font_bold, a.text_md, a.flex_wrap, a.flex_shrink]}
            numberOfLines={4}
            ellipsizeMode="clip">
            {text}
          </Text>
        </View>
      )}
    </View>
  )
}
