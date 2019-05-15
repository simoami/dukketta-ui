import { getIn } from 'formik';

export const fieldToTextField = ({ field, form: { touched, errors, isSubmitting }, ...props }, { disabled = false, ...otherProps} = {}) => {
  const {name} = field;

  const fieldError = getIn(errors, name);
  const showError = getIn(touched, name) && !!fieldError;
  return {
    ...props,
    ...otherProps,
    ...field,
    error: showError,
    helperText: showError ? fieldError : props.helperText,
    disabled: isSubmitting || disabled
  };
};

export const fieldToCheckbox = ({ field, form: { isSubmitting }, disabled = false, ...props }) => {

  return {
    ...props,
    ...field,
    // TODO handle indeterminate
    disabled: isSubmitting || disabled,
    checked: field.value ? 'checked' : '',
    value: field.value ? 'checked' : ''
  };
};

export const fieldToMonthField = ({ field, form: { touched, errors, isSubmitting, setFieldValue }, ...props }, { disabled = false, getValue, onChange, ...otherProps } = {}) => {
  const { name } = field;

  const onDateChange = e => {
    const value = onChange(e.target.value);
    setFieldValue(name, value);
  };
  const fieldError = getIn(errors, name);
  const showError = getIn(touched, name) && !!fieldError;
  return {
    ...props,
    ...otherProps,
    ...field,
    value: getValue(field.value),
    error: showError,
    helperText: showError ? fieldError : props.helperText,
    disabled: isSubmitting || disabled,
    onChange: onDateChange
  };
};
