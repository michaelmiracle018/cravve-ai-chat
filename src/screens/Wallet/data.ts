export const createNGMFormSteps = [
  {
    id: 'Step 1',
    name: 'country',
    fields: ['id_country', 'bank_id_number'],
  },
  {
    id: 'Step 2',
    name: 'Id number',
    fields: ['id_type', 'id_number', 'dob'],
  },
  {
    id: 'Step 3',
    name: 'Address',
    fields: ['line1', 'city', 'state', 'country', 'postal_code'],
  },
]

export const paymentTypeByXOFCountries = [
  {
    country: 'Ivory Coast',
    countryCode: 'CI',
    paymentTypes: [
      {
        label: 'Orange Money',
        value: 'orange',
      },
      {
        label: 'MTN',
        value: 'mtn',
      },
      {
        label: 'Moov Money',
        value: 'moov',
      },
      {
        label: 'Wave Money',
        value: 'wave',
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
        value: 'togocom',
      },
      {
        label: 'Moov Money',
        value: 'moov',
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

export const collectionXOFMobileMoneyFormSteps = [
  {
    id: 'Step 1',
    name: 'amount & country',
    fields: ['amount'],
  },
  {
    id: 'Step 2',
    name: 'payment type',
    fields: ['countryCode'],
  },
  {
    id: 'Step 3',
    name: 'account details',
    fields: ['accountNumber', 'bankCode'],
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
  // {
  //   label: 'Burkina Faso',
  //   value: 'BF',
  // },
  {
    label: 'Togo',
    value: 'TG',
  },
  // {
  //   label: 'Mali',
  //   value: 'ML',
  // },
]
