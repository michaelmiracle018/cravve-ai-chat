import {useState} from 'react'
import {type StyleProp, View, type ViewStyle} from 'react-native'
import Animated, {
  FadeInUp,
  FadeOutUp,
  LayoutAnimationConfig,
} from 'react-native-reanimated'
import {msg, Trans} from '@lingui/macro'
import {useLingui} from '@lingui/react'
import {useNavigation} from '@react-navigation/native'

import {type NavigationProp} from '#/lib/routes/types'
import {atoms as a, native, useTheme} from '#/alf'
import {Button, ButtonIcon} from '#/components/Button'
import * as Dialog from '#/components/Dialog'
import {PlusLarge_Stroke2_Corner0_Rounded as Plus} from '#/components/icons/Plus'
import {TimesLarge_Stroke2_Corner0_Rounded as CloseIcon} from '#/components/icons/Times'
import {Text} from '#/components/Typography'
import {AntDesign, Feather, Ionicons} from '#/constants/icons'

interface Props {
  dialogControl: Dialog.DialogControlProps
}

type ActionButtonProps = {
  icon: React.ReactNode // can be any icon component
  label: string
  onPress: () => void
  style?: StyleProp<ViewStyle>
  testID?: string
  palette: {
    contrast_25: string
    contrast_900: string
  }
}

export default function AccountBalanceDialog({dialogControl}: Props) {
  const t = useTheme()
  const {_} = useLingui()
  // const [isChecked, setIsChecked] = useState(false)
  const navigation = useNavigation<NavigationProp>()
  const [showAddFunds, setShowAddFunds] = useState(false)

  // const onToggleOptOut = useCallback(() => {
  //   setIsChecked(!isChecked)
  // }, [isChecked])

  // console.log(isChecked);

  return (
    <Dialog.Outer control={dialogControl}>
      <Dialog.Handle />
      <Dialog.ScrollableInner label={_(msg` user infor`)}>
        <LayoutAnimationConfig skipExiting skipEntering>
          <View>
            <View style={[a.justify_end, a.align_end]}>
              <Button
                label={_(msg`Close`)}
                onPress={() => dialogControl.close()}
                size="small"
                //   variant="ghost"
                color="secondary"
                shape="round">
                <ButtonIcon icon={CloseIcon} />
              </Button>
            </View>
            <View style={[a.flex_row, a.align_center, a.gap_sm]}>
              <Text style={[a.text_xl, a.font_bold]}>GHS</Text>
              <Text style={[a.text_xl, a.font_bold]}>0.00</Text>
            </View>
            <View>
              <Button
                style={[a.mt_3xl]}
                testID="Edit fx quote"
                label={_(msg`Edit fx quote`)}
                onPress={() => {
                  setShowAddFunds(!showAddFunds)
                }}>
                <View style={[a.flex_row, a.justify_between, a.align_center]}>
                  <View
                    style={[a.flex_row, a.gap_sm, a.align_center, a.flex_1]}>
                    <View
                      style={[
                        a.justify_center,
                        a.align_center,
                        a.rounded_full,
                        {
                          backgroundColor: t.palette.contrast_25,
                          width: 40,
                          height: 40,
                        },
                      ]}>
                      <Plus style={[{color: t.palette.contrast_900}]} />
                    </View>
                    <Text style={[a.font_medium, a.text_lg]}>
                      <Trans>Add Funds</Trans>
                    </Text>
                  </View>
                  <View>
                    <Feather
                      name="chevron-down"
                      size={24}
                      style={[{color: t.palette.contrast_900}]}
                    />
                  </View>
                </View>
              </Button>
            </View>
            {showAddFunds && (
              <Animated.View
                entering={native(FadeInUp)}
                exiting={native(FadeOutUp)}
                style={[a.mt_sm, a.pl_5xl]}>
                <Button
                  style={[a.justify_between, a.flex_row, a.align_center]}
                  testID="Edit fx quote"
                  label={_(msg`Edit fx quote`)}
                  onPress={() => {
                    setShowAddFunds(false)
                    dialogControl.close()
                    navigation.navigate('AddFundBankXOFScreen')
                  }}>
                  <View style={[a.flex_row, a.gap_sm, a.align_center]}>
                    <Text style={[a.font_medium, a.text_md]}>
                      <Trans>Bank</Trans>
                    </Text>
                  </View>
                </Button>
                <Button
                  style={[
                    a.justify_between,
                    a.flex_row,
                    a.align_center,
                    a.mt_md,
                  ]}
                  testID="Edit fx quote"
                  label={_(msg`Edit fx quote`)}
                  onPress={() => {
                    setShowAddFunds(false)
                    dialogControl.close()
                    navigation.navigate('AddFundXOFMobileMoneyPageScreen')
                  }}>
                  <View style={[a.flex_row, a.gap_sm, a.align_center]}>
                    <Text style={[a.font_medium, a.text_md]}>
                      <Trans>Mobile Money</Trans>
                    </Text>
                  </View>
                </Button>
              </Animated.View>
            )}
            <View>
              <ActionButton
                icon={<Plus style={[{color: t.palette.contrast_900}]} />}
                label={_(msg`Add Funds`)}
                palette={t.palette}
                testID={_(msg`Add Funds`)}
                onPress={() => {
                  navigation.navigate('AddFundNGNInformationScreen')
                  dialogControl.close()
                }}
              />
            </View>
            <View>
              <ActionButton
                icon={
                  <Ionicons
                    name="wallet-outline"
                    size={18}
                    style={[{color: t.palette.contrast_900}]}
                  />
                }
                label={_(msg`Cash Out`)}
                palette={t.palette}
                testID={_(msg`Cash Out`)}
                onPress={() => {
                  navigation.navigate('WithdrawalScreen', {
                    name: _(msg`Cash Out`),
                  })

                  dialogControl.close()
                }}
              />
            </View>
            <View>
              <ActionButton
                icon={
                  <Feather
                    name="arrow-up-right"
                    size={24}
                    style={[{color: t.palette.contrast_900}]}
                  />
                }
                label={_(msg`Send Money`)}
                palette={t.palette}
                testID={_(msg`Send Money`)}
                onPress={() => {
                  navigation.navigate('WithdrawalScreen', {
                    name: _(msg`Send Money`),
                  })
                  dialogControl.close()
                }}
              />
            </View>
            <View>
              <ActionButton
                icon={
                  <AntDesign
                    name="swap"
                    size={20}
                    color={t.palette.contrast_900}
                  />
                }
                label={_(msg`Move Funds`)}
                palette={t.palette}
                testID={_(msg`Move Funds`)}
                onPress={() => {
                  navigation.navigate('MoveFundScreen')
                  dialogControl.close()
                }}
              />
            </View>
          </View>
          <Dialog.Close />
        </LayoutAnimationConfig>
      </Dialog.ScrollableInner>
    </Dialog.Outer>
  )
}

export const ActionButton = ({
  icon,
  label,
  onPress,
  style,
  testID,
  palette,
}: ActionButtonProps) => {
  return (
    <View>
      <Button
        style={[a.justify_between, a.flex_row, a.align_center, a.mt_3xl, style]}
        testID={testID}
        label={label}
        onPress={onPress}>
        <View style={[a.flex_row, a.gap_sm, a.align_center]}>
          <View
            style={[
              a.justify_center,
              a.align_center,
              a.rounded_full,
              {
                backgroundColor: palette.contrast_25,
                width: 40,
                height: 40,
              },
            ]}>
            {icon}
          </View>
          <Text style={[a.font_medium, a.text_lg]}>
            <Trans>{label}</Trans>
          </Text>
        </View>
      </Button>
    </View>
  )
}
