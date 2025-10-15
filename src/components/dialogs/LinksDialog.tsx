import {View} from 'react-native'
import {LayoutAnimationConfig} from 'react-native-reanimated'
import * as Clipboard from 'expo-clipboard'
import {msg, Trans} from '@lingui/macro'
import {useLingui} from '@lingui/react'

import {atoms as a, useTheme} from '#/alf'
import {Button, ButtonIcon} from '#/components/Button'
import * as Dialog from '#/components/Dialog'
import {ChevronRight_Stroke2_Corner0_Rounded as ChevronRightIcon} from '#/components/icons/Chevron'
import * as toast from '#/components/Toast'
import {Text} from '#/components/Typography'
import {FontAwesome6, MaterialIcons} from '#/constants/icons'
import {useOpenLink} from '#/utils/inAppBrowser'

interface Props {
  dialogControl: Dialog.DialogControlProps
  link: string
}

interface SettingsButtonProps {
  testID?: string
  label: string | React.ReactNode
  onPress: () => void
  leadingIcon?: React.ReactNode
  trailingIcon?: React.ReactNode
}

export default function LinkDialog({dialogControl, link}: Props) {
  const {_} = useLingui()

  const t = useTheme()
  const openLink = useOpenLink()
  const copyToClipboard = async (data: any) => {
    await Clipboard.setStringAsync(data)
    const copied = await Clipboard.getStringAsync()
    if (copied) {
      dialogControl.close()
      toast.show('Text copied to clipboard', {
        type: 'success',
      })
    }
  }

  //   const handleShare = async () => {
  //     try {
  //         const shareMsg = _(msg`Share SendAfrika with friends`)
  //       const result = await Share.share({
  //         message: link,
  //         url: link,
  //         title: 'SendAfrika',
  //       })

  //       if (result.action === Share.sharedAction) {
  //         if (result.activityType) {
  //           // Shared with activity type of result.activityType
  //           console.log(result.activityType)
  //         } else {
  //           // Shared
  //           console.log('success')
  //         }
  //       } else if (result.action === Share.dismissedAction) {
  //         // Dismissed
  //         console.log('Share dismissed')
  //       }
  //     } catch (error: any) {
  //       toast.show(error.message, {
  //         type: 'success',
  //       })
  //     }
  //   }

  return (
    <Dialog.Outer control={dialogControl}>
      <Dialog.Handle />
      <Dialog.ScrollableInner label={_(msg` user infor`)}>
        <LayoutAnimationConfig skipExiting skipEntering>
          <View style={[a.mt_md]}>
            <Text style={[a.text_md, a.font_bold, a.mb_sm]}>
              <Trans>Share with friends</Trans>
            </Text>
            <LinkButton
              testID="profile"
              leadingIcon={
                <FontAwesome6
                  name="copy"
                  size={24}
                  style={[{color: t.palette.contrast_300}]}
                />
              }
              trailingIcon={<ButtonIcon icon={ChevronRightIcon} size="md" />}
              label={_(msg`Copy link`)}
              onPress={() => copyToClipboard(link)}
            />
            <LinkButton
              testID="profile"
              leadingIcon={
                <MaterialIcons
                  name="open-in-new"
                  size={24}
                  style={[{color: t.palette.contrast_300}]}
                />
              }
              trailingIcon={<ButtonIcon icon={ChevronRightIcon} size="md" />}
              label={_(msg`Open link`)}
              onPress={() => {
                openLink({
                  url: link,
                  urlType: 'in_app_browser',
                })
                dialogControl.close()
              }}
            />
            {/* <LinkButton
              testID="profile"
              leadingIcon={
                <Feather name="share-2" size={24}
                  style={[{color: t.palette.contrast_300}]}
                />
              }
              trailingIcon={<ButtonIcon icon={ChevronRightIcon} size="md" />}
              label={_(msg`Share link`)}
              onPress={() => {
               handleShare()
                dialogControl.close()
              }}
            /> */}
          </View>
          <Dialog.Close />
        </LayoutAnimationConfig>
      </Dialog.ScrollableInner>
    </Dialog.Outer>
  )
}

export const LinkButton: React.FC<SettingsButtonProps> = ({
  testID,
  label,
  onPress,
  leadingIcon,
}) => {
  return (
    <Button
      label="profile"
      style={[a.justify_between, a.flex_row, a.align_center, a.mb_2xl, a.mt_sm]}
      testID={testID}
      onPress={onPress}>
      <View style={[a.flex_row, a.gap_sm, a.align_center]}>
        {leadingIcon}
        {<Text style={[a.font_bold, a.text_md]}>{label}</Text>}
      </View>
      {/* <View>{trailingIcon}</View> */}
    </Button>
  )
}
