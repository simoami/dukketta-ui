import { getIn } from 'formik'

export const fieldToTextField = (
  { field, form: { touched, errors, isSubmitting }, ...props },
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

export const fieldToRadioGroup = ({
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

export const fieldToCheckbox = ({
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

export const fieldToMonthField = (
  { field, form: { touched, errors, isSubmitting, setFieldValue }, ...props },
  {
    disabled = false,
    getStringValue,
    getOffset,
    helperText,
    ...otherProps
  } = {},
) => {
  const { name } = field
  const onChange = e => {
    const value = getOffset(e.target.value)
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

export const fieldToSlider = (
  { field, form: { isSubmitting, setFieldValue, setFieldTouched }, ...props },
  { disabled = false, ...otherProps } = {},
) => {
  const { name } = field
  const onChange = (e, value) => {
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

export const fieldToPanelField = (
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
