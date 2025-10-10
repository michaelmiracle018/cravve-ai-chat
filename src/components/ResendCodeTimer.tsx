import {View} from 'react-native'
import {msg, Trans} from '@lingui/macro'
import {useLingui} from '@lingui/react'
import CountDown from 'new-react-native-countdown-component'

import {atoms as a, useTheme} from '#/alf'
import {Button, ButtonText} from './Button'
import {Loader} from './Loader'
import {Text} from './Typography'

type Props = {
  setShowTimer: (value: boolean) => void
  showTimer: boolean
  handleResend?: () => void
  isPending?: boolean
}

export default function ResendCodeTimer({
  setShowTimer,
  showTimer,
  isPending,
  handleResend,
}: Props) {
  const t = useTheme()
  const {_} = useLingui()

  // * HANDLE TIMER END FUNCTION
  const handleTimerEnd = () => {
    setShowTimer(false)
    // Do something when the timer ends
  }
  // timer  is 90
  return (
    <View>
      {showTimer ? (
        <View style={[a.flex_row, a.align_center, a.gap_lg]}>
          <Text>
            <Trans>can resend code after</Trans>
          </Text>
          <CountDown
            id="timerCount"
            until={120}
            size={12}
            onFinish={handleTimerEnd}
            digitStyle={{
              backgroundColor: t.palette.white,
              borderWidth: 1,
              borderColor: t.palette.contrast_50,
            }}
            digitTxtStyle={[
              a.text_sm,
              {
                color: t.palette.primary_600,
              },
            ]}
            separatorStyle={[
              a.text_lg,
              ,
              {
                color: t.palette.primary_300,
              },
            ]}
            timeToShow={['M', 'S']}
            timeLabels={{m: undefined, s: undefined}}
            showSeparator
          />
        </View>
      ) : (
        <View style={[a.flex_row, a.align_center]}>
          <Text>
            <Trans>Didn't receive a code?</Trans>
          </Text>
          {isPending ? (
            <Loader style={[{color: t.palette.primary_600}]} />
          ) : (
            <Button
              size="small"
              label={_(msg`handle Resend`)}
              onPress={handleResend}>
              <ButtonText style={[{color: t.palette.primary_600}, a.font_bold]}>
                <Trans>Resend</Trans>
              </ButtonText>
            </Button>
          )}
        </View>
      )}
    </View>
  )
}
