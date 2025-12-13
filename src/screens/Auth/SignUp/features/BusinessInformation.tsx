import {useMemo, useRef} from 'react'
import {View} from 'react-native'
import {msg, Trans} from '@lingui/macro'
import {useLingui} from '@lingui/react'
import {
  type Control,
  Controller,
  type FieldErrors,
  type UseFormSetValue,
  useFormState,
  useWatch,
} from 'react-hook-form'

import {atoms as a, useTheme} from '#/alf'
import {Button, ButtonIcon, ButtonText} from '#/components/Button'
import DropDownHeader from '#/components/DropDownHeader'
import DropdownSelect from '#/components/dropDownSelect/DropDownSelect'
import {type DropdownSelectHandle} from '#/components/dropDownSelect/types/index.types'
import * as TextField from '#/components/forms/TextField'
import {TimesLarge_Stroke2_Corner0_Rounded as CloseIcon} from '#/components/icons/Times'
import {Loader} from '#/components/Loader'
import {magicModal} from '#/components/magicModal'
import PersonalInformationMagicModal from '#/components/magicModal/PersonalInformationMagicModal'
import {ScreenTransition} from '#/components/ScreenTransition'
import {Text} from '#/components/Typography'
import {MaterialCommunityIcons} from '#/constants/icons'
import countriesJson from '../../../../../assets/countries/countries.json'
import {type userSignUpProps} from '..'
import {businessType, incorporationItems} from '../data'

interface signUp {
  control: Control<userSignUpProps, any>
  errors: FieldErrors<userSignUpProps>
  nextFormStep: () => void
  prevFormStep: () => void
  setValue: UseFormSetValue<userSignUpProps>
}

export default function BusinessInformation({
  control,
  nextFormStep,
  prevFormStep,
}: signUp) {
  const t = useTheme()
  const {_} = useLingui()
  const {errors} = useFormState({control})
  const watchBusinessType = useWatch({
    control,
    name: 'businessType',
  })
  const currencyRefModal = useRef<DropdownSelectHandle | null>(null)

  const listCountries = useMemo(() => {
    const getFilterItems = countriesJson.filter(item => item.isActive === true)
    return getFilterItems.map(item => ({
      label: `${item?.name}`,
      value: item?.name,
    }))
  }, [])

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
              <Trans>Business Information</Trans>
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

          <View style={[a.mt_xl, a.mb_xl]}>
            <Controller
              control={control}
              rules={{
                required: _(msg`This field is required.`),
              }}
              render={({field: {onChange, value}}: any) => {
                return (
                  <DropdownSelect
                    selectedValue={value}
                    onValueChange={(value: string) => {
                      onChange(value)
                    }}
                    canUnSelect={true}
                    label={_(msg`Business Type`)}
                    labelStyle={[
                      a.text_sm,
                      a.font_bold,
                      t.atoms.text_contrast_medium,
                      {
                        paddingBottom: 7,
                      },
                    ]}
                    dropdownStyle={{
                      minWidth: 100,
                      paddingLeft: 10,
                      height: 48,
                    }}
                    dropdownIconStyle={{top: 10, right: 8}}
                    primaryColor={t.palette.positive_300}
                    ref={currencyRefModal}
                    options={businessType}
                    modalOptionsContainerStyle={{maxHeight: '88%'}}
                    listHeaderComponent={
                      <DropDownHeader>
                        <View style={[a.justify_end, a.align_end]}>
                          <Button
                            label={_(msg`Close`)}
                            onPress={() => currencyRefModal.current?.close()}
                            size="small"
                            color="secondary"
                            shape="round">
                            <ButtonIcon icon={CloseIcon} />
                          </Button>
                        </View>
                      </DropDownHeader>
                    }
                  />
                )
              }}
              name="businessType"
            />
            {errors?.businessType?.ref?.name === 'businessType' && (
              <Text
                style={[a.text_sm, a.mt_xs, {color: t.palette.negative_500}]}>
                {errors?.businessType?.message}
              </Text>
            )}
          </View>

          <View>
            <TextField.LabelText>
              <Trans>Business Name</Trans>
            </TextField.LabelText>
            <TextField.Root>
              <Controller
                control={control}
                name="businessName"
                rules={{
                  required: _(msg`business name is required`),
                }}
                render={({field: {onChange, onBlur, value}}) => (
                  <>
                    <TextField.Input
                      testID="businessName"
                      style={[]}
                      label={_(msg`Enter your business name`)}
                      autoCapitalize="none"
                      keyboardType="email-address"
                      returnKeyType="next"
                      onBlur={onBlur}
                      onChangeText={onChange}
                      value={value}
                    />
                  </>
                )}
              />
            </TextField.Root>
            {errors?.businessName?.ref?.name === 'businessName' && (
              <Text
                style={[a.text_sm, a.mt_xs, {color: t.palette.negative_500}]}>
                {errors?.businessName?.message}
              </Text>
            )}
          </View>
          {watchBusinessType === 'REGISTERED' && (
            <View>
              <View style={[a.mt_2xl, a.mb_2xl]}>
                <Controller
                  control={control}
                  rules={{
                    required: _(msg`This field is required.`),
                  }}
                  render={({field: {onChange, value}}: any) => {
                    return (
                      <DropdownSelect
                        selectedValue={value}
                        onValueChange={(value: string) => {
                          onChange(value)
                        }}
                        canUnSelect={true}
                        label={_(msg`Incorporation Type`)}
                        labelStyle={[
                          a.text_sm,
                          a.font_bold,
                          t.atoms.text_contrast_medium,
                          {
                            paddingBottom: 7,
                          },
                        ]}
                        dropdownStyle={{
                          minWidth: 100,
                          paddingLeft: 10,
                          height: 48,
                        }}
                        dropdownIconStyle={{top: 10, right: 8}}
                        primaryColor={t.palette.positive_300}
                        options={incorporationItems}
                        ref={currencyRefModal}
                        isSearchable
                        modalOptionsContainerStyle={{maxHeight: '88%'}}
                        listHeaderComponent={
                          <DropDownHeader>
                            <View style={[a.justify_end, a.align_end]}>
                              <Button
                                label={_(msg`Close`)}
                                onPress={() =>
                                  currencyRefModal.current?.close()
                                }
                                size="small"
                                color="secondary"
                                shape="round">
                                <ButtonIcon icon={CloseIcon} />
                              </Button>
                            </View>
                          </DropDownHeader>
                        }
                      />
                    )
                  }}
                  name="incorporationType"
                />
                {errors?.incorporationType?.ref?.name ===
                  'incorporationType' && (
                  <Text
                    style={[
                      a.text_sm,
                      a.mt_xs,
                      {color: t.palette.negative_500},
                    ]}>
                    {errors?.incorporationType?.message}
                  </Text>
                )}
              </View>

              <View style={[a.mb_2xl]}>
                <Controller
                  control={control}
                  rules={{
                    required: _(msg`This field is required.`),
                  }}
                  render={({field: {onChange, value}}: any) => {
                    return (
                      <DropdownSelect
                        selectedValue={value}
                        onValueChange={(value: string) => {
                          onChange(value)
                        }}
                        canUnSelect={true}
                        label={_(msg`Incorporation Country`)}
                        labelStyle={[
                          a.text_sm,
                          a.font_bold,
                          t.atoms.text_contrast_medium,
                          {
                            paddingBottom: 7,
                          },
                        ]}
                        dropdownStyle={{
                          minWidth: 100,
                          paddingLeft: 10,
                          height: 48,
                        }}
                        dropdownIconStyle={{top: 10, right: 8}}
                        primaryColor={t.palette.positive_300}
                        options={listCountries}
                        isSearchable
                        modalOptionsContainerStyle={{maxHeight: '88%'}}
                        ref={currencyRefModal}
                        listHeaderComponent={
                          <DropDownHeader>
                            <View style={[a.justify_end, a.align_end]}>
                              <Button
                                label={_(msg`Close`)}
                                onPress={() =>
                                  currencyRefModal.current?.close()
                                }
                                size="small"
                                color="secondary"
                                shape="round">
                                <ButtonIcon icon={CloseIcon} />
                              </Button>
                            </View>
                          </DropDownHeader>
                        }
                      />
                    )
                  }}
                  name="incorporationCountry"
                />
                {errors?.incorporationCountry?.ref?.name ===
                  'incorporationCountry' && (
                  <Text
                    style={[
                      a.text_sm,
                      a.mt_xs,
                      {color: t.palette.negative_500},
                    ]}>
                    {errors?.incorporationCountry?.message}
                  </Text>
                )}
              </View>

              <View>
                <TextField.LabelText>
                  <Trans>Registration Number</Trans>
                </TextField.LabelText>
                <TextField.Root>
                  <Controller
                    control={control}
                    name="registrationNumber"
                    rules={{
                      required: _(msg`last name is required`),
                    }}
                    render={({field: {onChange, onBlur, value}}) => (
                      <>
                        <TextField.Input
                          testID="registrationNumber"
                          style={[]}
                          label={_(msg`Enter your registration number`)}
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
                {errors?.registrationNumber?.ref?.name ===
                  'registrationNumber' && (
                  <Text
                    style={[
                      a.text_sm,
                      a.mt_xs,
                      {color: t.palette.negative_500},
                    ]}>
                    {errors?.registrationNumber?.message}
                  </Text>
                )}
              </View>

              <View style={[a.mt_2xl]}>
                <TextField.LabelText>
                  <Trans>Website Url</Trans>
                </TextField.LabelText>
                <TextField.Root>
                  <Controller
                    control={control}
                    name="website"
                    rules={{
                      required: false,
                    }}
                    render={({field: {onChange, onBlur, value}}) => (
                      <>
                        <TextField.Input
                          testID="website"
                          style={[]}
                          label={_(msg`Enter your website`)}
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
            </View>
          )}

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
