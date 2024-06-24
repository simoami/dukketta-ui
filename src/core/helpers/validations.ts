import * as Yup from 'yup'
import { stringDateWithOffset } from '@/core/helpers/common'

const MONTHS_IN_YEAR = 12

// private method to cache schema instances
function cache<T>(fn: () => T): () => T {
  let schema: T | null = null
  return (): T => {
    if (!schema) schema = fn()
    return schema
  }
}

export const ProjectSchema = cache(() =>
  Yup.object({
    id: Yup.string().nullable(),
    name: Yup.string().default('').required('Field is required'),
    description: Yup.string().nullable().default(''),
    startPeriod: Yup.string()
      .default(() => stringDateWithOffset(new Date(), 1))
      .required('Field is required'),
    currency: Yup.string().oneOf(['usd', 'eur']).default('usd').required('Field is required'),
    forecastYears: Yup.number()
      .typeError('Must be a number')
      .min(1)
      .default(1)
      .required('Field is required'),
    fiscalStartMonth: Yup.number().typeError('Must be a number').min(1).max(12).default(1),
    visibility: Yup.string().oneOf(['private', 'team', 'collaborators']).default('team'),
    templateId: Yup.string().nullable(),
  }).noUnknown(),
)

export const ProjectTemplateSchema = cache(() =>
  Yup.object({
    id: Yup.string().nullable(),
    name: Yup.string().default('').required('Field is required'),
    description: Yup.string().nullable().default(''),
    data: Yup.string(),
    shared: Yup.bool().default(false),
    projectId: Yup.string().required('Field is required'),
    userId: Yup.string(),
    organizationId: Yup.string(),
  }).noUnknown(),
)

export const EntitySchema = cache(() =>
  Yup.object({
    id: Yup.string().nullable(),
    name: Yup.string().default('').required('Field is required'),
    description: Yup.string().nullable().default(''),
    projectId: Yup.string().required('Field is required'),
    createDefaultGroup: Yup.bool().default(true),
  }).noUnknown(),
)

export const FlowPricingSchema = cache(() =>
  Yup.object({
    cash: Yup.array(
      Yup.number()
        .typeError('cash values must be a number')
        .min(0, 'cash values must be greater than zero'),
    ),
    recognition: Yup.array(
      Yup.number()
        .typeError('recognition values must be a number')
        .min(0, 'recognition values must be zero or more'),
    ),
    invoice: Yup.array(
      Yup.number()
        .typeError('invoice values must be a number')
        .min(0, 'invoice values must be zero or more'),
    ),
  })
    .transform((v: any): any => (v ? v : {}))
    .noUnknown(),
)

export const FlowForecastSchema = cache(() =>
  Yup.object({
    price: Yup.array(Yup.number().typeError('Must be a number').min(0, 'must be zero or more')),
    quantity: Yup.array(Yup.number().typeError('Must be a number').min(0, 'must be zero or more')),
  })
    .transform((v: any): any => (v ? v : {}))
    .noUnknown(),
)

export const LoanDataSchema = cache(() =>
  Yup.object({
    loanType: Yup.string().oneOf(['simple']).default('simple'),
    loanAmount: Yup.number()
      .typeError('Loan Amount must be a number')
      .min(0, 'Loan Amount must be zero or more')
      .default(0),
    loanTerm: Yup.number().typeError('Must be a number').min(0, 'must be zero or more'),
    loanTermYears: Yup.number()
      .typeError('Loan Term Years must be a number')
      .min(0, 'Loan Term Years must be zero or more')
      .max(30, 'Loan Term Years must be less than or equal to 30')
      .default(0),
    loanTermMonths: Yup.number()
      .typeError('Loan Term Months must be a number')
      .min(0, 'Loan Term Months must be zero or more')
      .max(360, 'Loan Term Months must be less than or equal to 360')
      .default(0),
    interestRate: Yup.number()
      .typeError('Interest Rate must be a number')
      .min(0, 'Interest Rate must be zero or more')
      .max(100)
      .default(0),
    paymentsPerYear: Yup.number()
      .typeError('Payments per Year must be a number')
      .positive('Payments per Year must be positive')
      .max(12)
      .default(12),
    compoundFrequency: Yup.number()
      .typeError('Frequency must be a number')
      .min(0, 'Frequency must be zero or more')
      .max(12)
      .default(12),
    extraPayment: Yup.number()
      .typeError('Extra Payments must be a number')
      .min(0, 'Extra Payments must be zero or more')
      .default(0),
    finalAmount: Yup.number()
      .typeError('Final Amount must be a number')
      .min(0, 'Final Amount must be zero or more')
      .default(0),
    interestOnlyPeriod: Yup.number()
      .typeError('Interest-Only Period must be a number')
      .min(0, 'Interest-Only Period must be zero or more')
      .default(0),
    processAsFunding: Yup.bool().default(false),
  })
    .transform((v: any): any => (v ? v : {}))
    .noUnknown()
    .test('loanData.interestOnlyPeriod', function (value) {
      if (!value) return true
      const { loanTermMonths, loanTermYears, paymentsPerYear, interestOnlyPeriod } = value
      const loanTerm = loanTermMonths + loanTermYears * MONTHS_IN_YEAR
      const numberOfPayments = Math.ceil(loanTerm / MONTHS_IN_YEAR) * paymentsPerYear

      if (interestOnlyPeriod > numberOfPayments) {
        return this.createError({
          path: 'loanData.interestOnlyPeriod',
          message: 'The interest-only payments exceed the total payments',
        })
      }
      return true
    }),
)

export const FlowSchema = cache(() =>
  Yup.object({
    id: Yup.string().nullable(),
    name: Yup.string().default('').required('Field is required'),
    description: Yup.string().nullable().default(''),
    type: Yup.string().oneOf(['inflow', 'outflow', 'loan']).required('Field is required'),
    cashFlow: Yup.string()
      .oneOf(['operating', 'investing', 'financing'])
      .when('type', (type: string, schema: Yup.AnySchema<any>) => {
        return type === 'loan' ? schema.nullable() : schema.required('Field is required')
      }),
    profitLoss: Yup.string()
      .oneOf(['direct', 'indirect', 'taxes', 'dividends', 'none'])
      .when('type', (type: string, schema: Yup.AnySchema<any>) => {
        return type === 'loan' ? schema.nullable() : schema.required('Field is required')
      }),
    profitLossSubcategory: Yup.string()
      .oneOf([
        '',
        'revenue',
        'cogs',
        'sga',
        'unusual-income',
        'unusual-expense',
        'other-income',
        'other-expense',
        'interest-income',
        'interest-expense',
        'taxes-operating',
        'taxes-financing',
        'taxes-investing',
        'dividends',
        'depreciation',
      ])
      .when('profitLoss', (type: string, schema: Yup.AnySchema<any>) => {
        return type === 'none' ? schema.nullable() : schema.required('Field is required')
      }),
    balanceSheet: Yup.string()
      .oneOf(['assets', 'liabilities', 'equity'])
      .when('type', (type: string, schema: Yup.AnySchema<any>) => {
        return type === 'loan' ? schema.nullable() : schema.required('Field is required')
      }),
    balanceSheetSubcategory: Yup.string()
      .oneOf([
        '',
        'cash',
        'receivables',
        'prepaid-expenses',
        'accrued-income',
        'inventory',
        'securities',
        'other-assets',
        'accrued-expenses',
        'payables',
        'unearned-income',
        'debt',
        'other-liabilities',
        'retained-earnings',
        'other-equity',
        'funding',
      ])
      .when('type', (type: string, schema: Yup.AnySchema<any>) => {
        return type === 'loan' ? schema.nullable() : schema.required('Field is required')
      }),
    // TODO remove this prop. Not in use anywhere
    // assetUsefulLife: Yup.number().typeError('Must be a number')
    //   .default(0)
    //   .min(0, 'must be zero or more'),
    startOffset: Yup.number().typeError('Must be a number').default(0),
    sortOrder: Yup.number().typeError('Must be a number').default(0),
    source: Yup.string().oneOf(['system', 'custom', 'preset']),
    pricing: FlowPricingSchema().when('type', (type: string, schema: Yup.AnySchema<any>) => {
      return type === 'loan' ? schema.nullable() : schema.required('Field is required')
    }),
    forecast: FlowForecastSchema().when('type', (type: string, schema: Yup.AnySchema<any>) => {
      return type === 'loan' ? schema.nullable() : schema.required('Field is required')
    }),
    seasonality: Yup.array()
      .of(
        Yup.number()
          .typeError('Must be a number')
          .min(0, 'must be zero or more')
          .max(100)
          .default(0),
      )
      .nullable(),
    loanData: LoanDataSchema().when('type', (type: string, schema: Yup.AnySchema<any>) => {
      return type === 'loan' ? schema.required('Field is required') : schema.strip()
    }),
    groupId: Yup.string()
      // .nullable()
      .required('Field is required'),
    userId: Yup.string().nullable(),
    // .required('Field is required') // Backend should override userId with current user on create
    project: Yup.object(),
    entity: Yup.object(),
    group: Yup.object(),
  })
    .noUnknown()
    .test('seasonality', function (value) {
      if (!value) return true
      const nearZero = 0.0000001
      const { seasonality } = value
      // this allows nullable to work, for FlowModal, which submits a flow without seasonality
      if (!Array.isArray(seasonality)) return true
      if (!seasonality.length) {
        return this.createError({
          path: 'seasonality',
          message: 'Seasonality data is missing',
        })
      }
      const sum = seasonality.reduce((a, b) => a + b, 0)
      const sumValid =
        sum > 0 && Math.abs(sum - 100 * (seasonality.length / MONTHS_IN_YEAR)) < nearZero
      const lengthValid = seasonality.length > 0 && seasonality.length % MONTHS_IN_YEAR === 0
      const valid = sumValid && lengthValid
      return (
        valid ||
        this.createError({
          path: 'seasonality',
          message: 'Rows should sum up to 100%',
        })
      )
    }),
)

export const FlowPropertiesSchema = cache(() =>
  Yup.object({
    id: FlowSchema().fields.id,
    name: FlowSchema().fields.name,
    description: FlowSchema().fields.description,
    startOffset: FlowSchema().fields.startOffset,
  }),
)

export const FlowModalSchema = cache(() =>
  Yup.object({
    flow: FlowSchema(),
    selectedPreset: Yup.object().nullable(),
    template: Yup.string().nullable(),
  }),
)

export const LoginSchema = cache(() =>
  Yup.object({
    username: Yup.string().required('Field is required'),
    password: Yup.string().required('Field is required'),
  }).noUnknown(),
)

export const Login2FASchema = cache(() =>
  Yup.object({
    code: Yup.string()
      .required('Field is required')
      .matches(/^[0-9]+$/, 'Must be only digits')
      .min(6, 'Must be exactly 6 digits')
      .max(6, 'Must be exactly 6 digits'),
  }).noUnknown(),
)

export const RecoverPasswordSchema = cache(() =>
  Yup.object({
    email: Yup.string().email('Must be a valid email'),
  }).noUnknown(),
)

export const ResetPasswordSchema = cache(() =>
  Yup.object({
    newPassword: Yup.string().min(2).required('Field is required'),
    repeatNewPassword: Yup.string().test(
      'match',
      'Passwords do not match', // your error message
      function () {
        return this.parent.newPassword === this.parent.repeatNewPassword
      },
    ),
    // Yup.string()
    // .equalTo(Yup.ref('newPassword'), 'Password does not match')
    // .required('Field is required'),
  }).noUnknown(),
)

export const ProfileSchema = cache(() =>
  Yup.object({
    name: Yup.string().default('').required('Field is required'),
    username: Yup.string().required('Field is required'),
    title: Yup.string().default(''),
    phone: Yup.string().default(''),
    language: Yup.string().default('en-us'),
    countryCode: Yup.string().default('us'),
    timezone: Yup.string().default('America/New_York'),
  }),
)

export const SignupProfileSchema = cache(() =>
  Yup.object({
    email: Yup.string().email('Must be a valid email').required('Field is required'),
    name: Yup.string().default('').required('Field is required'),
    avatar: Yup.string().default(''),
    password: Yup.string().min(8).required('Field is required'),
  }).noUnknown(),
)

export const InviteMembersSchema = cache(() =>
  Yup.object({
    recipients: Yup.array(
      Yup.object({
        name: Yup.string().required('Field is required'),
        email: Yup.string().email('Must be a valid email').required('Field is required'),
      }),
    )
      .ensure()
      .min(1),
    role: Yup.string().default('member').required('Field is required'),
    addToExistingProjects: Yup.bool().default(false),
    addToFutureProjects: Yup.bool().default(false),
  }).noUnknown(),
)

export const TransferOwnershipSchema = cache(() =>
  Yup.object({
    membershipId: Yup.string().required('Field is required'),
    password: Yup.string().required('Field is required'),
  }).noUnknown(),
)

export const AccountSetupMemberSchema = cache(() =>
  Yup.object({
    name: Yup.string().default('').required('Field is required'),
    avatar: Yup.string().default(''),
    password: Yup.string().required('Field is required'),
  }).noUnknown(),
)

export const AccountSetupTeamSchema = cache(() =>
  Yup.object({
    emails: Yup.array(Yup.string().email('Must be a valid email')).ensure().min(1),
  }).noUnknown(),
)

export const SetupOrgSchema = cache(() =>
  Yup.object({
    organizationName: Yup.string().default('').required('Field is required'),
    subdomain: Yup.string(),
  }).noUnknown(),
)

export const ChangePasswordSchema = cache(() =>
  Yup.object({
    currentPassword: Yup.string().required('Field is required'),
    newPassword: Yup.string().min(2).required('Field is required'),
    repeatNewPassword: Yup.string().test(
      'match',
      'Passwords do not match', // your error message
      function () {
        return this.parent.newPassword === this.parent.repeatNewPassword
      },
    ),
    // Yup.string()
    // .equalTo(Yup.ref('newPassword'), 'Password does not match')
    // .required('Field is required'),
  }).noUnknown(),
)

export const OTPCodeSchema = cache(() =>
  Yup.object({
    verificationCode: Yup.string()
      .required('Field is required')
      .matches(/^[0-9]+$/, 'Must be only digits')
      .min(5, 'Must be al least 5 digits'),
    // .test('len', 'Must be at least 5 digits', val => String(val).length >= 5),
  }).noUnknown(),
)

export const OrganizationSettingsSchema = cache(() =>
  Yup.object({
    name: Yup.string().required('Field is required').default(''),
    subdomain: Yup.string().required('Field is required').default(''),
    forceTwoFactor: Yup.boolean().default(false),
    onlyAllowDomain: Yup.boolean().default(false),
    autoJoinDomain: Yup.boolean().default(false),
  }).noUnknown(),
)

export const ApiKeySchema = cache(() =>
  Yup.object({
    name: Yup.string().default('').required('Field is required'),
    active: Yup.boolean().default(false),
    jwtApiKey: Yup.string(),
    // scopes: Yup.string().required('Field is required'),
    scopes: Yup.array(Yup.string()).ensure().min(1),
    organizationId: Yup.string(),
    ipRestrictions: Yup.array(Yup.string().min(1)).ensure(),
    referrerRestrictions: Yup.array(Yup.string().min(1)).ensure(),
    expiresAt: Yup.string(),
  }).noUnknown(),
)

export const PricingAutofillSchema = cache(() =>
  Yup.object({
    startMonth: Yup.number()
      .typeError('Must be a number')
      .min(1)
      .max(12)
      .default(1)
      .required('Field is required'),
    startYear: Yup.number()
      .typeError('Must be a number')
      .min(1)
      .default(1)
      .required('Field is required'),
    paymentFrequency: Yup.number()
      .typeError('Must be a number')
      .min(1)
      .default(1)
      .required('Field is required'),
    paymentRepeatType: Yup.string().default('payments').required('Field is required'),
    totalPayments: Yup.number()
      .typeError('Must be a number')
      .min(1)
      .default(1)
      .required('Field is required'),
    totalYears: Yup.number()
      .typeError('Must be a number')
      .min(1)
      .default(1)
      .required('Field is required'),
    totalAmount: Yup.number()
      .typeError('Must be a number')
      .moreThan(0)
      .default(0)
      .required('Field is required'),
    preserveDecimals: Yup.boolean().default(true).required('Field is required'),
  }),
)
