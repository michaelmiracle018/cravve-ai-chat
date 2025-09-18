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
