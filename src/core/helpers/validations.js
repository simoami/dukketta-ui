import * as Yup from 'yup'
import { stringDateWithOffset } from 'core/helpers/common'

const MONTHS_IN_YEAR = 12

export const ProjectSchema = Yup.object({
  id: Yup.string().nullable(),
  name: Yup.string()
    .default('')
    .required(),
  description: Yup.string()
    .nullable()
    .default(''),
  startPeriod: Yup.string()
    .default(() => stringDateWithOffset(new Date(), 1))
    .required(),
  currency: Yup.string()
    .oneOf(['usd', 'eur'])
    .default('usd')
    .required(),
  forecastYears: Yup.number()
    .min(1)
    .default(1)
    .required(),
  fiscalStartMonth: Yup.number()
    .min(1)
    .max(12)
    .default(1),
  public: Yup.bool().default(false),
  templateId: Yup.string().nullable(),
}).noUnknown()

export const ProjectTemplateSchema = Yup.object({
  id: Yup.string().nullable(),
  name: Yup.string()
    .default('')
    .required(),
  description: Yup.string()
    .nullable()
    .default(''),
  data: Yup.string(),
  shared: Yup.bool().default(false),
  projectId: Yup.string().required(),
  userId: Yup.string(),
  accountId: Yup.string(),
}).noUnknown()

export const EntitySchema = Yup.object({
  id: Yup.string().nullable(),
  name: Yup.string()
    .default('')
    .required(),
  description: Yup.string()
    .nullable()
    .default(''),
  projectId: Yup.string().required(),
  createDefaultGroup: Yup.bool().default(true),
}).noUnknown()

export const FlowPricingSchema = Yup.object({
  cash: Yup.array(Yup.number().min(0)),
  recognition: Yup.array(Yup.number().min(0)),
  invoice: Yup.array(Yup.number().min(0)),
}).noUnknown()

export const FlowForecastSchema = Yup.object({
  price: Yup.array(Yup.number().min(0)),
  quantity: Yup.array(Yup.number().min(0)),
}).noUnknown()

export const LoanDataSchema = Yup.object({
  loanType: Yup.string()
    .oneOf(['simple'])
    .default('simple'),
  loanAmount: Yup.number()
    .min(0)
    .default(0),
  // loanTerm: Yup.number().min(0),
  loanTermYears: Yup.number()
    .min(0)
    .max(30)
    .default(0),
  loanTermMonths: Yup.number()
    .min(0)
    .max(360)
    .default(0),
  interestRate: Yup.number()
    .min(0)
    .max(100)
    .default(0),
  paymentsPerYear: Yup.number()
    .moreThan(0)
    .max(12)
    .default(12),
  compoundFrequency: Yup.number()
    .min(0)
    .max(12)
    .default(12),
  extraPayment: Yup.number()
    .min(0)
    .default(0),
  finalAmount: Yup.number()
    .min(0)
    .default(0),
  interestOnlyPeriod: Yup.number()
    .min(0)
    .default(0),
  processAsFunding: Yup.bool()
    .default(false),
})
  .noUnknown()
  .test('loanData.interestOnlyPeriod', function (value) {
    if (!value) return true
    const {
      loanTermMonths,
      loanTermYears,
      paymentsPerYear,
      interestOnlyPeriod,
    } = value
    const loanTerm = loanTermMonths + loanTermYears * MONTHS_IN_YEAR
    const numberOfPayments =
      Math.ceil(loanTerm / MONTHS_IN_YEAR) * paymentsPerYear

    if (interestOnlyPeriod > numberOfPayments) {
      return this.createError({
        path: 'loanData.interestOnlyPeriod',
        message: 'The interest-only payments exceed the total payments',
      })
    }
    return true
  })

export const FlowSchema = Yup.object({
  id: Yup.string().nullable(),
  name: Yup.string()
    .default('')
    .required(),
  description: Yup.string()
    .nullable()
    .default(''),
  type: Yup.string()
    .oneOf(['inflow', 'outflow', 'loan'])
    .required(),
  cashFlow: Yup.string()
    .oneOf(['operating', 'investing', 'financing'])
    .when('type', (type, schema) => {
      return type === 'loan' ? schema.nullable() : schema.required()
    }),
  profitLoss: Yup.string()
    .oneOf(['direct', 'indirect', 'taxes', 'dividends', 'none'])
    .when('type', (type, schema) => {
      return type === 'loan' ? schema.nullable() : schema.required()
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
    .when('profitLoss', (type, schema) => {
      return type === 'none' ? schema.nullable() : schema.required()
    }),
  balanceSheet: Yup.string()
    .oneOf(['assets', 'liabilities', 'equity'])
    .when('type', (type, schema) => {
      return type === 'loan' ? schema.nullable() : schema.required()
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
    .when('type', (type, schema) => {
      return type === 'loan' ? schema.nullable() : schema.required()
    }),
  // TODO remove this prop. Not in use anywhere
  // assetUsefulLife: Yup.number()
  //   .default(0)
  //   .min(0),
  startOffset: Yup.number().default(0),
  sortOrder: Yup.number().default(0),
  source: Yup.string().oneOf(['system', 'custom', 'preset']),
  pricing: FlowPricingSchema.when('type', (type, schema) => {
    return type === 'loan' ? schema.nullable() : schema.required()
  }),
  forecast: FlowForecastSchema.when('type', (type, schema) => {
    return type === 'loan' ? schema.nullable() : schema.required()
  }),
  seasonality: Yup.array()
    .of(
      Yup.number()
        .min(0)
        .max(100)
    )
    .nullable(),
  loanData: LoanDataSchema.when('type', (type, schema) => {
    return type === 'loan' ? schema.required() : schema.strip()
  }),
  groupId: Yup.string()
    // .nullable()
    .required(),
  userId: Yup.string().nullable(),
  // .required() // Backend should override userId with current user on create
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
    const sum = seasonality.reduce((a, b) => a + b)
    const sumValid =
      sum > 0 &&
      Math.abs(sum - 100 * (seasonality.length / MONTHS_IN_YEAR)) < nearZero
    const lengthValid =
      seasonality.length > 0 && seasonality.length % MONTHS_IN_YEAR === 0
    const valid = sumValid && lengthValid
    return (
      valid ||
      this.createError({
        path: 'seasonality',
        message: 'Rows should sum up to 100%',
      })
    )
  })

export const FlowPropertiesSchema = Yup.object({
  id: FlowSchema.fields.id,
  name: FlowSchema.fields.name,
  description: FlowSchema.fields.description,
  startOffset: FlowSchema.fields.startOffset,
})

export const FlowModalSchema = Yup.object({
  flow: FlowSchema,
  selectedPreset: Yup.object().nullable(),
  template: Yup.string().nullable(),
})

export const LoginSchema = Yup.object({
  // email: Yup.string().email(),
  email: Yup.string().required(),
  password: Yup.string().required(),
}).noUnknown()

export const ProfileSchema = Yup.object({
  id: Yup.string().nullable(),
  firstName: Yup.string()
    .default('')
    .required(),
  lastName: Yup.string()
    .default('')
    .required(),
  title: Yup.string().default(''),
  username: Yup.string().required(),
  email: Yup.string().default(''),
  emailVerified: Yup.boolean().default(false),
  phone: Yup.string().default(''),
  phoneVerified: Yup.boolean().default(false),
  language: Yup.string()
    .oneOf(['', 'en', 'fr'])
    .default(''),
  // currentMembership
  // memberships
})

export const InviteMembersSchema = Yup.object({
  recipients: Yup.array(Yup.string().email()).ensure().min(1),
  addToExistingProjects: Yup.bool().default(false),
  addToFutureProjects: Yup.bool().default(false),
}).noUnknown()

export const AccountSetupMemberSchema = Yup.object({
  firstName: Yup.string()
    .default('')
    .required(),
  lastName: Yup.string()
    .default('')
    .required(),
  avatar: Yup.string().default(''),
  password: Yup.string().required(),
}).noUnknown()

export const AccountSetupTeamSchema = Yup.object({
  emails: Yup.array(Yup.string().email()).ensure().min(1),
}).noUnknown()
