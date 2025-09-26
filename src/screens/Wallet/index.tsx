/* eslint-disable react-hooks/exhaustive-deps */
import {useCallback, useRef, useState} from 'react'
import {Dimensions, View} from 'react-native'
import {msg, Trans} from '@lingui/macro'
import {useLingui} from '@lingui/react'
import {useNavigation} from '@react-navigation/native'

import {HITSLOP_20} from '#/lib/constants'
import {useInitialNumToRender} from '#/lib/hooks/useInitialNumToRender'
import {type NavigationProp} from '#/lib/routes/types'
import {isIOS, isNative} from '#/platform/detection'
import {useSetMinimalShellMode} from '#/state/shell'
import {List, type ListMethods} from '#/view/com/util/List'
import {LoadLatestBtn} from '#/view/com/util/load-latest/LoadLatestBtn'
import {atoms as a, useTheme} from '#/alf'
import {Button, ButtonText} from '#/components/Button'
// import {Loader} from '#/components/Loader'
import * as Dialog from '#/components/Dialog'
import AccountBalanceDialog from '#/components/dialogs/AccountBalanceDialog'
// import withdrawalCountriesJson from '../../../assets/countries/withdrawalCountries.json'
import * as ToggleButton from '#/components/forms/ToggleButton'
import {useHeaderOffset} from '#/components/hooks/useHeaderOffset'
import {Eye_Stroke2_Corner0_Rounded as Eye} from '#/components/icons/Eye'
import {EyeSlash_Stroke2_Corner0_Rounded as EyeSlash} from '#/components/icons/EyeSlash'
import * as Layout from '#/components/Layout'
import {Text} from '#/components/Typography'
import {Feather, MaterialIcons} from '#/constants/icons'
import RenderTransaction from './features/RenderTransaction'

export default function Wallet() {
  const accountBalanceDialogControl = Dialog.useDialogControl()

  const t = useTheme()
  const navigation = useNavigation<NavigationProp>()
  const {_} = useLingui()
  const [showBalance, setShowBalance] = useState(true)
  const [selectAccountType, setSelectAccountType] = useState('MAIN_WALLET')
  const [isScrolledDown, setIsScrolledDown] = useState(false)
  const initialNumToRender = useInitialNumToRender()
  const headerOffset = useHeaderOffset()
  const setMinimalShellMode = useSetMinimalShellMode()

  const scrollElRef = useRef<ListMethods>(null)

  const scrollToTop = useCallback(() => {
    scrollElRef.current?.scrollToOffset({
      animated: isNative,
      offset: -headerOffset,
    })
    setMinimalShellMode(false)
  }, [headerOffset, setMinimalShellMode])
  const onPressLoadLatest = useCallback(() => {
    scrollToTop()
  }, [scrollToTop])

  const data = Array.from({length: 5}, (_, i) => ({
    id: i.toString(),
    title: `Item ${i + 1}`,
  }))
  const AccountBalanceHeader = useCallback(() => {
    return (
      <View style={[a.px_md]}>
        <View style={[a.flex_row, a.justify_between, a.align_center]}>
          <Text style={[a.font_bold, a.text_lg]}>
            <Trans>Transactions</Trans>
          </Text>
          <View style={[a.flex_row, a.justify_center, a.align_center, a.mt_lg]}>
            <Button
              size="small"
              label={_(msg`View More`)}
              style={[{backgroundColor: t.palette.primary_25}, a.rounded_full]}
              onPress={() => {
                navigation.navigate('TransactionHistoryScreen')
              }}>
              <ButtonText style={[{color: t.palette.primary_600}, a.text_md]}>
                <Trans>View more</Trans>
              </ButtonText>
            </Button>
          </View>
        </View>
        <View
          style={[
            a.my_md,
            a.border_b,
            a.rounded_xs,
            a.flex_1,
            {borderColor: t.palette.contrast_25, borderWidth: 1},
          ]}
        />
      </View>
    )
  }, [])

  const RenderTransactionHistory = useCallback(() => {
    return <RenderTransaction />
  }, [])

  return (
    <>
      <Layout.Screen testID="WalletScreen" style={[t.atoms.bg]}>
        <View
          style={[
            a.px_lg,
            a.flex_row,
            a.justify_between,
            a.align_center,
            a.mb_md,
          ]}>
          <View style={[a.flex_row, a.align_center, a.gap_sm]}>
            <Text style={[a.font_bold, a.text_xl]}>
              <Trans>Account Balance</Trans>
            </Text>
            <View>
              <Button
                style={[
                  a.justify_center,
                  a.align_center,
                  a.rounded_full,
                  {
                    backgroundColor: t.palette.contrast_25,
                    width: 35,
                    height: 35,
                  },
                ]}
                testID="wallet"
                label={_(msg`wallet`)}
                hitSlop={HITSLOP_20}
                color="secondary"
                size="small"
                onPress={() => {
                  setShowBalance(!showBalance)
                }}>
                {showBalance ? (
                  <EyeSlash
                    size="md"
                    style={[{color: t.palette.contrast_900}]}
                  />
                ) : (
                  <Eye size="md" style={[{color: t.palette.contrast_900}]} />
                )}
              </Button>
            </View>
          </View>
          <Button
            style={[
              a.justify_center,
              a.align_center,
              a.rounded_full,
              {
                backgroundColor: t.palette.contrast_25,
                width: 43,
                height: 43,
              },
            ]}
            testID=""
            label={_(msg`wallet`)}
            hitSlop={HITSLOP_20}
            color="secondary"
            size="small"
            onPress={() => navigation.navigate('BeneficiaryAccountScreen')}>
            <MaterialIcons
              name="payments"
              size={18}
              style={[{color: t.palette.contrast_900}]}
            />
          </Button>
        </View>
        <View style={[a.px_lg, a.mb_md]}>
          <View>
            <View style={[a.gap_sm, a.mt_xl, a.mb_3xl]}>
              <ToggleButton.Group
                label={_(msg`Auth mode`)}
                values={[selectAccountType]}
                onChange={([value]) => setSelectAccountType(value)}>
                <ToggleButton.Button
                  name="TRADING_WALLET"
                  label={_(msg`TRADING_WALLET`)}>
                  <ToggleButton.ButtonText>
                    <Trans>Trading Account</Trans>
                  </ToggleButton.ButtonText>
                </ToggleButton.Button>
                <ToggleButton.Button
                  name="MAIN_WALLET"
                  label={_(msg`MAIN_WALLET`)}>
                  <ToggleButton.ButtonText>
                    <Trans>Main Account</Trans>
                  </ToggleButton.ButtonText>
                </ToggleButton.Button>
              </ToggleButton.Group>
            </View>
            <View>
              <View
                style={[
                  a.flex_row,
                  a.align_center,
                  a.justify_between,
                  a.flex_wrap,
                  a.gap_lg,
                ]}>
                <Button
                  style={[
                    a.justify_start,
                    {backgroundColor: t.palette.contrast_25},
                  ]}
                  size="small"
                  label={_(msg`Sign Up`)}
                  onPress={() => accountBalanceDialogControl.open()}>
                  <View>
                    <View style={[a.flex_row, a.align_center, a.gap_sm]}>
                      <Text style={[a.text_lg]}>🇬🇭</Text>
                      <ButtonText style={[a.font_bold, a.text_md]}>
                        <Trans>GHS</Trans>
                      </ButtonText>
                    </View>
                    <View style={[a.flex_row, a.gap_xs, a.align_center]}>
                      <Text style={[a.text_xl, a.font_heavy]}>
                        {showBalance ? '0.00' : '****'}
                      </Text>
                      <Feather
                        name="chevron-down"
                        size={24}
                        style={[{color: t.palette.contrast_900}]}
                      />
                    </View>
                  </View>
                </Button>

                <Button
                  style={[
                    a.justify_start,
                    {backgroundColor: t.palette.contrast_25},
                  ]}
                  size="small"
                  label={_(msg`Sign Up`)}
                  onPress={() => {}}>
                  <View>
                    <View style={[a.flex_row, a.align_center, a.gap_sm]}>
                      <Text style={[a.text_lg]}>🇳🇬</Text>
                      <ButtonText style={[a.font_bold, a.text_md]}>
                        <Trans>NGN</Trans>
                      </ButtonText>
                    </View>
                    <View style={[a.flex_row, a.gap_xs, a.align_center]}>
                      <Text style={[a.text_xl, a.font_heavy]}>
                        {showBalance ? '0.00' : '****'}
                      </Text>
                      <Feather
                        name="chevron-down"
                        size={24}
                        style={[{color: t.palette.contrast_900}]}
                      />
                    </View>
                  </View>
                </Button>

                <Button
                  style={[
                    a.justify_start,
                    {backgroundColor: t.palette.contrast_25},
                  ]}
                  size="small"
                  label={_(msg`Sign Up`)}
                  onPress={() => {}}>
                  <View>
                    <View style={[a.flex_row, a.align_center, a.gap_sm]}>
                      <Text style={[a.text_lg]}>🇬🇭</Text>
                      <ButtonText style={[a.font_bold, a.text_md]}>
                        <Trans>XOF</Trans>
                      </ButtonText>
                    </View>
                    <View style={[a.flex_row, a.gap_xs, a.align_center]}>
                      <Text style={[a.text_xl, a.font_heavy]}>
                        {showBalance ? '0.00' : '****'}
                      </Text>
                      <Feather
                        name="chevron-down"
                        size={24}
                        style={[{color: t.palette.contrast_900}]}
                      />
                    </View>
                  </View>
                </Button>
              </View>
            </View>
          </View>
        </View>
        <View>
          <List
            keyboardShouldPersistTaps="handled"
            testID={true ? `${'accountWallet'}-flatlist` : undefined}
            ref={scrollElRef}
            data={data}
            keyExtractor={item => item.id}
            renderItem={RenderTransactionHistory}
            ListFooterComponent={
              <View
                style={[a.flex_row, a.justify_center, a.align_center, a.mt_lg]}>
                <Button
                  size="small"
                  label={_(msg`See More`)}
                  onPress={() => {}}>
                  <ButtonText
                    style={[a.text_lg, {color: t.palette.primary_600}]}>
                    <Trans>View More</Trans>
                  </ButtonText>
                </Button>
              </View>
            }
            ListHeaderComponent={AccountBalanceHeader}
            // refreshing={isPTRing}
            // onRefresh={onRefresh}
            // headerOffset={headerOffset}
            // progressViewOffset={progressViewOffset}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{
              minHeight: Dimensions.get('window').height * 1.7,
            }}
            onScrolledDownChange={setIsScrolledDown}
            // onEndReached={onEndReached}
            onEndReachedThreshold={2} // number of posts left to trigger load more
            removeClippedSubviews={true}
            // extraData={extraData}
            // desktopFixedHeight={
            //   desktopFixedHeightOffset ? desktopFixedHeightOffset : true
            // }
            initialNumToRender={initialNumToRender}
            windowSize={9}
            maxToRenderPerBatch={isIOS ? 5 : 1}
            updateCellsBatchingPeriod={40}
            // onItemSeen={onItemSeen}
          />
          {isScrolledDown && (
            <LoadLatestBtn
              onPress={onPressLoadLatest}
              label={_(msg`Load new posts`)}
              showIndicator={true}
            />
          )}
        </View>
      </Layout.Screen>
      <AccountBalanceDialog dialogControl={accountBalanceDialogControl} />
    </>
  )
}
