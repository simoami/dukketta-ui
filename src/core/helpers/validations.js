import * as Yup from 'yup';
import { stringDateWithOffset } from 'core/helpers/common';

export const ProjectSchema = Yup.object({
  id: Yup.string()
    .nullable(),
  name: Yup.string()
    .default('')
    .required(),
  description: Yup.string()
    .default(''),
  startPeriod: Yup.string()
    .nullable()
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
  templateId: Yup.string()
    .nullable()
}).noUnknown();

export const EntitySchema = Yup.object({
  id: Yup.string()
    .nullable(),
  name: Yup.string()
    .default('')
    .required(),
  description: Yup.string()
    .default(''),
  projectId: Yup.string()
    .nullable()
    .required(),
  createDefaultAssembly: Yup.bool()
    .default(true)
}).noUnknown();
