import {
  TextFieldProps as MuiTextFieldProps,
  RadioGroupProps as MuiRadioGroupProps,
  CheckboxProps as MuiCheckboxProps,
  SliderProps as MuiSliderProps,
} from '@material-ui/core'
import { FieldProps, FormikValues, getIn } from 'formik'

interface BaseProps extends FieldProps, Omit<MuiTextFieldProps, 'name' | 'value' | 'error'> {}
interface TextFieldProps extends FieldProps, Omit<MuiTextFieldProps, 'name' | 'value' | 'error'> {}
interface RadioGroupProps extends FieldProps, Omit<MuiRadioGroupProps, 'name' | 'value'> {
  disabled: boolean
}
interface CheckboxProps
  extends FieldProps,
    Omit<
      MuiCheckboxProps,
      'name' | 'value' | 'error' | 'form' | 'checked' | 'defaultChecked' //| 'type'
    > {
  // type?: string
}
type FieldToTextField = (values: TextFieldProps, params?: any) => any
type FieldToRadioGroup = (values: RadioGroupProps, params?: any) => MuiRadioGroupProps
type FieldToCheckbox = (values: CheckboxProps, params?: any) => MuiCheckboxProps
type FieldToMonthField = (values: BaseProps, params?: any) => any
type FieldToSlider = (values: BaseProps, params?: any) => MuiSliderProps
type FieldToPanelField = (values: BaseProps, params?: any) => any

export const fieldToTextField: FieldToTextField = (
  { field, form: { touched, errors, isSubmitting }, ...props }: FormikValues,
  { disabled = false, helperText, ...otherProps } = {},
) => {
  const { name } = field
  const fieldError = getIn(errors, name)
  const showError = getIn(touched, name) && !!fieldError
  return {
    ...props,
    ...otherProps,
    ...field,
    error: showError,
    helperText: showError ? fieldError : helperText,
    disabled: isSubmitting || disabled,
    // disabled: disabled != undefined ? disabled : isSubmitting,
  }
}

export const fieldToRadioGroup: FieldToRadioGroup = ({
  field,
  form: { isSubmitting },
  disabled = false,
  ...props
}) => {
  return {
    ...props,
    ...field,
    disabled: isSubmitting || disabled,
    // disabled: disabled != undefined ? disabled : isSubmitting,
  }
}

export const fieldToCheckbox: FieldToCheckbox = ({
  field,
  form: { isSubmitting },
  disabled = false,
  ...props
}) => {
  return {
    ...props,
    ...field,
    // TODO handle indeterminate
    disabled: isSubmitting || disabled,
    checked: Boolean(field.value),
    value: field.value ? 'checked' : '',
  }
}

export const fieldToMonthField: FieldToMonthField = (
  { field, form: { touched, errors, isSubmitting, setFieldValue }, ...props },
  { disabled = false, getStringValue, getOffset, helperText, ...otherProps } = {},
) => {
  const { name } = field
  const onChange = (e: React.MouseEvent<HTMLElement>) => {
    const element = e.target as HTMLInputElement
    const value = getOffset(element.value)
    setFieldValue(name, value)
  }
  const fieldError = getIn(errors, name)
  const showError = getIn(touched, name) && !!fieldError
  return {
    ...props,
    ...otherProps,
    ...field,
    value: getStringValue(field.value),
    error: showError,
    helperText: showError ? fieldError : helperText,
    disabled: isSubmitting || disabled,
    onChange: onChange,
  }
}

export const fieldToSlider: FieldToSlider = (
  { field, form: { isSubmitting, setFieldValue, setFieldTouched }, ...props },
  { disabled = false, ...otherProps } = {},
) => {
  const { name } = field
  const onChange: MuiSliderProps['onChangeCommitted'] = (e, value) => {
    setFieldValue(name, value)
    setFieldTouched(name)
  }

  return {
    ...props,
    ...otherProps,
    // ...field,
    onChangeCommitted: onChange,
    disabled: isSubmitting || disabled,
  }
}

export const fieldToPanelField: FieldToPanelField = (
  { field, form: { touched, errors, isSubmitting }, ...props },
  { disabled = false, error, helperText, ...otherProps } = {},
) => {
  const { name } = field

  const fieldError = getIn(errors, name)
  const showError = getIn(touched, name) && !!fieldError
  return {
    ...props,
    ...otherProps,
    ...field,
    error: (showError ? fieldError : null) || error,
    disabled: isSubmitting || disabled,
  }
}
