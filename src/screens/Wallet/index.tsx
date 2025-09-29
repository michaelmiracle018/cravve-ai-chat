import {useCallback, useRef, useState} from 'react'
import {Dimensions, View} from 'react-native'
import {msg} from '@lingui/macro'
import {useLingui} from '@lingui/react'

import {useInitialNumToRender} from '#/lib/hooks/useInitialNumToRender'
import {isIOS, isNative} from '#/platform/detection'
import {useSetMinimalShellMode} from '#/state/shell'
import {List, type ListMethods} from '#/view/com/util/List'
import {LoadLatestBtn} from '#/view/com/util/load-latest/LoadLatestBtn'
import {useTheme} from '#/alf'
// import {Loader} from '#/components/Loader'
import * as Dialog from '#/components/Dialog'
import AccountBalanceDialog from '#/components/dialogs/AccountBalanceDialog'
// import withdrawalCountriesJson from '../../../assets/countries/withdrawalCountries.json'
import {useHeaderOffset} from '#/components/hooks/useHeaderOffset'
import * as Layout from '#/components/Layout'
import MarketHeader from '../Market/features/MarketHeader'
import AccountBalance from './features/AccountBalance'
import RenderTransactionNew from './features/RenderTransactionNew'

export default function Wallet() {
  const accountBalanceDialogControl = Dialog.useDialogControl()
  const t = useTheme()
  const {_} = useLingui()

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

  const data = Array.from({length: 3}, (_, i) => ({
    id: i.toString(),
    title: `Item ${i + 1}`,
  }))
  const AccountBalanceHeader = useCallback(() => {
    return <AccountBalance />
  }, [])

  const RenderTransactionHistory = useCallback(() => {
    return <RenderTransactionNew />
  }, [])

  return (
    <>
      <Layout.Screen testID="WalletScreen" style={[t.atoms.bg]}>
        <View>
          <MarketHeader />
        </View>

        <View>
          <List
            keyboardShouldPersistTaps="handled"
            testID={true ? `${'accountWallet'}-flatlist` : undefined}
            ref={scrollElRef}
            data={data}
            keyExtractor={item => item.id}
            renderItem={RenderTransactionHistory}
            ListHeaderComponent={AccountBalanceHeader}
            // refreshing={isPTRing}
            // onRefresh={onRefresh}
            // headerOffset={headerOffset}
            // progressViewOffset={progressViewOffset}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{
              paddingBottom: 200,
              minHeight: Dimensions.get('window').height * 1,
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
              additionalBottomInset={150}
            />
          )}
        </View>
      </Layout.Screen>
      <AccountBalanceDialog dialogControl={accountBalanceDialogControl} />
    </>
  )
}
