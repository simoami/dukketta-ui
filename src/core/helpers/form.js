import { getIn } from 'formik';

export const fieldToTextField = ({ field, form: { touched, errors, isSubmitting }, disabled = false, ...props }) => {
  const {name} = field;

  const fieldError = getIn(errors, name);
  const showError = getIn(touched, name) && !!fieldError;

  return {
    ...props,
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
