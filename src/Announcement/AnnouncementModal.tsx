import {Text, TouchableOpacity, View} from 'react-native'

import {atoms as a, useTheme} from '#/alf'
import {HelloWave} from '#/components/HelloWave'
import {Overlay} from '#/components/PolicyUpdateOverlay/Overlay'

export function AnnouncementModal({onDone}: {onDone: () => void}) {
  const t = useTheme()

  return (
    <Overlay label="New Updates Announcement">
      <View style={[a.gap_md]}>
        {/* Announcement Badge */}
        <View
          style={[
            a.self_start,
            a.rounded_full,
            a.px_md,
            a.py_xs,
            {backgroundColor: t.palette.primary_50},
          ]}>
          <Text
            style={[a.font_bold, a.text_sm, {color: t.palette.primary_600}]}>
            Announcement
          </Text>
        </View>

        {/* Header */}
        <View style={[a.flex_row, a.gap_xs]}>
          <Text style={[a.text_3xl, a.font_bold, t.atoms.text]}>Hey there</Text>
          <HelloWave />
        </View>
        {/* Body Content */}
        <View style={[a.my_md]}>
          <Text style={[a.text_2xl, t.atoms.text_contrast_medium]}>hello</Text>
          <Text style={[a.text_md, t.atoms.text_contrast_medium, a.mt_sm]}>
            Learn more about these changes and how to share your thoughts with
            us by
          </Text>
        </View>

        {/* Action Button */}
        <TouchableOpacity
          accessibilityRole="button"
          activeOpacity={0.7}
          onPress={onDone}
          style={[
            a.w_full,
            a.rounded_md,
            a.p_lg,
            a.align_center,
            a.justify_center,
            {backgroundColor: t.palette.primary_500},
          ]}>
          <Text style={[a.text_md, a.font_bold, {color: 'white'}]}>
            Continue
          </Text>
        </TouchableOpacity>

        {/* Footer Text */}
        <Text style={[a.text_md, t.atoms.text_contrast_medium, a.mt_sm]}>
          By clicking "Continue" you acknowledge that you understand and agree
          to these updates.
        </Text>
      </View>
    </Overlay>
  )
}
