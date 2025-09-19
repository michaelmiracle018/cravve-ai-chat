import {View} from 'react-native'
import {OtpInput} from 'react-native-otp-entry'
import {Trans} from '@lingui/macro'

import {atoms as a, useTheme} from '#/alf'
import {Button, ButtonIcon, ButtonText} from '#/components/Button'
// import {useRef, useState} from 'react'
import {Loader} from '#/components/Loader'
import ResendCodeTimer from '#/components/ResendCodeTimer'
import {Text} from '#/components/Typography'

type Props = {
  setShowOtpEmail: (value: boolean) => void
  email: string
  nextFormStep: () => void
  showTimerEmail: boolean
  setShowTimerEmail: (value: boolean) => void
  handleResend: () => void
  pinId: string
  setValue: any
  isPending: boolean
}

export default function OtpEmailCode({
  setShowOtpEmail,
  email,
  nextFormStep,
  setShowTimerEmail,
  showTimerEmail,
  handleResend,
  //   pinId,
  //   setValue,
  //   isPending,
}: Props) {
  //   const [otpCode, setOtpCode] = useState('')
  //   const otpRef = useRef<OtpInputRef>(null)
  const t = useTheme()

  return (
    <View>
      <Text style={[a.font_bold, a.text_2xl, a.mb_md]}>
        <Trans>Verify your email</Trans>
      </Text>
      <Text style={[a.text_lg]}>
        <Trans>Please enter the 6-digits sent to</Trans>
      </Text>
      <Text
        style={[
          a.font_bold,
          a.text_md,
          a.mb_xl,
          {color: t.palette.primary_600},
        ]}>
        {email}
      </Text>
      <View>
        <OtpInput
          numberOfDigits={6}
          focusColor={t.palette.primary_500}
          autoFocus={true}
          hideStick={false}
          blurOnFilled={true}
          disabled={false}
          placeholder="******"
          type="numeric"
          secureTextEntry={true}
          focusStickBlinkingDuration={500}
          onFocus={() => console.log('Focused')}
          onBlur={() => console.log('Blurred')}
          onTextChange={text => console.log(text)}
          onFilled={text => console.log(`OTP is ${text}`)}
          textInputProps={{
            accessibilityLabel: 'One-Time Password',
          }}
          textProps={{
            accessibilityRole: 'text',
            accessibilityLabel: 'OTP digit',
            allowFontScaling: false,
          }}
          theme={{
            pinCodeTextStyle: {color: t.palette.primary_600},
          }}
        />
      </View>
      <View style={[a.mt_5xl, a.flex_row, a.align_center, a.gap_2xl]}>
        <Button
          style={[a.mt_2xl, a.flex_1, {backgroundColor: t.palette.primary_600}]}
          label="Login"
          color="primary"
          size="large"
          disabled={false}
          onPress={() => {
            setShowOtpEmail(false)
          }}>
          <ButtonText>
            <Trans>Back to email</Trans>
          </ButtonText>
        </Button>
        <Button
          style={[a.mt_2xl, a.flex_1, {backgroundColor: t.palette.primary_600}]}
          label="Login"
          color="primary"
          size="large"
          disabled={false}
          onPress={nextFormStep}>
          <ButtonText>
            <Trans>Verify</Trans>
          </ButtonText>
          {false && <ButtonIcon icon={Loader} />}
        </Button>
      </View>
      <View style={[a.mt_2xl]}>
        <ResendCodeTimer
          showTimer={showTimerEmail}
          setShowTimer={setShowTimerEmail}
          handleResend={handleResend}
          isPending={false}
        />
      </View>
    </View>
  )
}
