export const signUpFormSteps = [
  {
    id: 'Step 1',
    name: 'accountName',
    fields: ['accountName'],
  },
  {
    id: 'Step 2',
    name: 'email',
    fields: ['email', 'isEmailVerified'],
  },
  {
    id: 'Step 3',
    name: 'phoneNumber',
    fields: [
      'phoneNumber',
      'isPhoneNumberVerified',
      'country',
      'dialCode',
      'countryCode',
    ],
  },
  {
    id: 'Step 4',
    name: 'personal information',
    fields: ['firstName', 'lastName', 'otherNames'],
  },
  {
    id: 'Step 5',
    name: 'business information',
    fields: [
      'businessType',
      'businessName',
      'incorporationType',
      'incorporationCountry',
      'registrationNumber',
      'website',
    ],
  },
  {
    id: 'Step 6',
    name: 'password information',
    fields: ['password', 'confirmPassword'],
  },
]

export const businessType = [
  {
    label: `REGISTERED BUSINESS`,
    value: 'REGISTERED',
  },
  {
    label: `NON REGISTERED BUSINESS`,
    value: 'NON REGISTERED',
  },
]

export const incorporationItems = [
  {
    label: 'Sole Proprietorship',
    value: 'sole_proprietorship',
  },
  {
    label: 'Private Limited Company',
    value: 'private_limited_company',
  },
  {
    label: 'Public Limited Company',
    value: 'public_limited_company',
  },
  {
    label: 'Limited Partnership',
    value: 'limited_partnership',
  },
  {
    label: 'Holding Company',
    value: 'holding_company',
  },
  {
    label: 'Non Government Organisation',
    value: 'non_government_organisation',
  },
  {
    label: 'Statutory Company',
    value: 'statutory_company',
  },
  {
    label: 'Subsidiary Company',
    value: 'subsidiary_company',
  },
  {
    label: 'Unlimited Partnership',
    value: 'unlimited_partnership',
  },
  {
    label: 'Charitable Incorporated Organisation',
    value: 'charitable_incorporated_organisation',
  },
  {
    label: 'Chartered Company',
    value: 'chartered_company',
  },
]
