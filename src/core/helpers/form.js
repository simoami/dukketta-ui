import { getIn } from 'formik';

export const fieldToTextField = ({ field, form, disabled = false, ...props }) => {
  const {name} = field;
  const {touched, errors, isSubmitting} = form;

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

