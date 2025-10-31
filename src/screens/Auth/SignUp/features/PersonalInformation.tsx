import {View} from 'react-native'
import {msg, Trans} from '@lingui/macro'
import {useLingui} from '@lingui/react'
import {
  type Control,
  Controller,
  type FieldErrors,
  type UseFormSetValue,
  useFormState,
} from 'react-hook-form'

import {atoms as a, useTheme} from '#/alf'
import {Button, ButtonIcon, ButtonText} from '#/components/Button'
import * as TextField from '#/components/forms/TextField'
import {Loader} from '#/components/Loader'
import {magicModal} from '#/components/magicModal'
import PersonalInformationMagicModal from '#/components/magicModal/PersonalInformationMagicModal'
import {ScreenTransition} from '#/components/ScreenTransition'
import {Text} from '#/components/Typography'
import {MaterialCommunityIcons} from '#/constants/icons'
import {type userSignUpProps} from '..'

interface signUp {
  control: Control<userSignUpProps, any>
  errors: FieldErrors<userSignUpProps>
  nextFormStep: () => void
  prevFormStep: () => void
  setValue: UseFormSetValue<userSignUpProps>
}

export default function PersonalInformation({
  control,
  nextFormStep,
  prevFormStep,
}: signUp) {
  const t = useTheme()
  const {_} = useLingui()

  const {errors} = useFormState({control})

  const showPersonalInformationMagicModal = async () => {
    magicModal.show(() => <PersonalInformationMagicModal />, {
      swipeDirection: undefined,
      style: {
        padding: 8,
      },
    })
  }

  return (
    <>
      <ScreenTransition>
        <View>
          <View style={[a.flex_row, a.align_center]}>
            <Text style={[a.font_bold, a.text_2xl, a.mb_md]}>
              <Trans>Personal Information</Trans>
            </Text>
            <Button
              style={[a.mb_sm]}
              size="small"
              label={_(msg`Sign Up`)}
              onPress={showPersonalInformationMagicModal}>
              <MaterialCommunityIcons
                name="alert-circle"
                size={24}
                color="black"
                style={[t.atoms.text_contrast_high]}
              />
            </Button>
          </View>
          <Text style={[a.text_md]}>
            <Trans>
              Ensure that the names provided match the name on your ID card.
            </Trans>
          </Text>

          <View style={[a.mt_xl]}>
            <TextField.LabelText>
              <Trans>First Name</Trans>
            </TextField.LabelText>
            <TextField.Root>
              <Controller
                control={control}
                name="firstName"
                rules={{
                  required: _(msg`first name is required`),
                }}
                render={({field: {onChange, onBlur, value}}) => (
                  <>
                    <TextField.Input
                      testID="firstName"
                      style={[]}
                      label={_(msg`Enter your first name`)}
                      autoCapitalize="none"
                      keyboardType="email-address"
                      returnKeyType="next"
                      onBlur={onBlur}
                      onChangeText={text => onChange(text.trim())}
                      value={value}
                    />
                  </>
                )}
              />
            </TextField.Root>
            {errors?.firstName?.ref?.name === 'firstName' && (
              <Text
                style={[a.text_sm, a.mt_xs, {color: t.palette.negative_500}]}>
                {errors?.firstName?.message}
              </Text>
            )}
          </View>
          <View style={[a.mt_xl]}>
            <TextField.LabelText>
              <Trans>Last Name</Trans>
            </TextField.LabelText>
            <TextField.Root>
              <Controller
                control={control}
                name="lastName"
                rules={{
                  required: _(msg`last name is required`),
                }}
                render={({field: {onChange, onBlur, value}}) => (
                  <>
                    <TextField.Input
                      testID="lastName"
                      style={[]}
                      label={_(msg`Enter your last name`)}
                      autoCapitalize="none"
                      keyboardType="email-address"
                      returnKeyType="next"
                      onBlur={onBlur}
                      onChangeText={text => onChange(text.trim())}
                      value={value}
                    />
                  </>
                )}
              />
            </TextField.Root>
            {errors?.lastName?.ref?.name === 'lastName' && (
              <Text
                style={[a.text_sm, a.mt_xs, {color: t.palette.negative_500}]}>
                {errors?.lastName?.message}
              </Text>
            )}
          </View>
          <View style={[a.mt_xl]}>
            <TextField.LabelText>
              <Trans>Other Names</Trans>
            </TextField.LabelText>
            <TextField.Root>
              <Controller
                control={control}
                name="otherNames"
                rules={{
                  required: false,
                }}
                render={({field: {onChange, onBlur, value}}) => (
                  <>
                    <TextField.Input
                      testID="otherNames"
                      style={[]}
                      label={_(msg`Enter your other names`)}
                      autoCapitalize="none"
                      keyboardType="email-address"
                      returnKeyType="next"
                      onBlur={onBlur}
                      onChangeText={text => onChange(text.trim())}
                      value={value}
                    />
                  </>
                )}
              />
            </TextField.Root>
          </View>
          <View style={[a.mt_5xl, a.flex_row, a.align_center, a.gap_2xl]}>
            <Button
              style={[
                a.mt_2xl,
                a.flex_1,
                {backgroundColor: t.palette.primary_600},
              ]}
              label="Login"
              color="primary"
              size="large"
              disabled={false}
              onPress={prevFormStep}>
              <ButtonText>
                <Trans>Prev</Trans>
              </ButtonText>
            </Button>
            <Button
              style={[
                a.mt_2xl,
                a.flex_1,
                {backgroundColor: t.palette.primary_600},
              ]}
              label="Login"
              color="primary"
              size="large"
              disabled={false}
              onPress={nextFormStep}>
              <ButtonText>
                <Trans>Next</Trans>
              </ButtonText>
              {false && <ButtonIcon icon={Loader} />}
            </Button>
          </View>
        </View>
      </ScreenTransition>
    </>
  )
}
