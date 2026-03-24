export const paymentFormSteps = [
  {
    id: 'Step 1',
    name: 'country & currency',
    fields: ['currency'],
  },
  {
    id: 'Step 2',
    name: 'payment type',
    fields: ['paymentType', 'countryCFACode'],
  },
  {
    id: 'Step 3',
    name: 'account details',
    fields: ['accountName', 'accountNumber', 'bankName', 'address'],
  },
]

export const newCurrencyData = [
  {
    label: 'NGN',
    value: 'NGN',
  },
  {
    label: 'GHS',
    value: 'GHS',
  },
  {
    label: 'XOF',
    value: 'XOF',
  },
]

export const paymentTypeForXOFCountries = [
  {label: 'Mobile Money', value: 'MOBILE_MONEY'},
]

export const paymentTypeByXAFCountries = [
  {
    country: 'Cameroon',
    countryCode: 'CM',
    paymentTypes: [
      {
        label: 'Orange Money',
        value: 'orange-Orange Money',
      },
    ],
  },
]

export const paymentDataInfo = [
  {
    countryCode: 'GH',
    currency: 'GHS',
    mobile_money_data: 'MOBILE_MONEY',
    bank_data: 'BANK',
    paymentType: [
      {
        label: 'Mobile Money',
        value: 'MOMO',
      },
      {
        label: 'Bank',
        value: 'BANK',
      },
    ],
  },
  {
    countryCode: 'NG',
    mobile_money_data: 'MOBILE_MONEY',
    bank_data: 'BANK',
    currency: 'NGN',
    paymentType: [
      {
        label: 'Bank',
        value: 'BANK',
      },
    ],
  },
]

export const paymentTypeByXOFCountries = [
  {
    country: 'Ivory Coast',
    countryCode: 'CI',
    paymentTypes: [
      {
        label: 'Orange Money',
        value: 'orange-Orange Money',
      },
      {
        label: 'MTN',
        value: 'mtn-MTN',
      },
      {
        label: 'Moov Money',
        value: 'moov-Moov Money',
      },
      {
        label: 'Wave Money',
        value: 'wave-Wave Money',
      },
    ],
  },
  {
    country: 'Senegal',
    countryCode: 'SN',
    paymentTypes: [
      {
        label: 'Orange Money',
        value: 'orange-Orange Money',
      },
      {
        label: 'Free Money',
        value: 'free-Free Money',
      },
      {
        label: 'Wave Money',
        value: 'wave-Wave Money',
      },
    ],
  },
  {
    country: 'Benin',
    countryCode: 'BJ',
    paymentTypes: [
      {
        label: 'MTN Money',
        value: 'mtn-MTN Money',
      },
      {
        label: 'Moov Money',
        value: 'moov-Moov Money',
      },
    ],
  },
  {
    country: 'Togo',
    countryCode: 'TG',
    paymentTypes: [
      {
        label: 'Togo Com',
        value: 'togocom-togocom',
      },
      {
        label: 'Moov Money',
        value: 'moov-Moov Money',
      },
    ],
  },
  {
    country: 'Burkina Faso',
    countryCode: 'BF',
    paymentTypes: [
      {
        label: 'Orange Money',
        value: 'orange-Orange Money',
      },
      {
        label: 'Moov Money',
        value: 'moov-Moov Money',
      },
    ],
  },
]

export const countriesXOFCurrency = [
  {
    label: 'Ivory Coast',
    value: 'CI',
  },
  // {
  //   label: 'Senegal',
  //   value: 'SN',
  // },
  // {
  //   label: 'Benin',
  //   value: 'BJ',
  // },
  {
    label: 'Togo',
    value: 'TG',
  },
  // {
  //   label: 'Burkina Faso',
  //   value: 'BF',
  // },
]
