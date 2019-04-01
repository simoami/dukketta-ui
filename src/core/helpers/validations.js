import * as Yup from 'yup';

export const ProjectSchema = Yup.object({
  id: Yup.string().nullable(),
  name: Yup.string()
    .required(),
  description: Yup.string(),
  startPeriod: Yup.string()
    .required(),
  currency: Yup.string()
    .oneOf(['usd', 'eur'])
    .required(),
  templateId: Yup.string().nullable()
});
