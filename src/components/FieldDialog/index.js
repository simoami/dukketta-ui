import React, { useCallback } from 'react'
import PropTypes from 'prop-types'
import useMediaQuery from '@material-ui/core/useMediaQuery'
import { Field, Form, Formik } from 'formik'
import { fieldToTextField } from 'core/helpers/form'
import TextField from '@material-ui/core/TextField'
import Button from '@material-ui/core/Button'
import Dialog from '@material-ui/core/Dialog'
import DialogContent from '@material-ui/core/DialogContent'
import DialogContentText from '@material-ui/core/DialogContentText'
import DialogActions from '@material-ui/core/DialogActions'
import DialogTitle from '@material-ui/core/DialogTitle'
import { Trans } from 'react-i18next'

const FieldDialog = ({
  open,
  title,
  subheading,
  fieldTitle,
  fieldType,
  fieldValue,
  confirmLabel,
  onConfirm,
  onClose,
  ...props
}) => {
  const initialValues = { value: fieldValue }
  const fullscreen = useMediaQuery(theme => theme.breakpoints.down('xs'))
  const handleSubmit = useCallback((values, { setSubmitting }) => {
    onConfirm && onConfirm(values.value)
    setSubmitting(false)
  }, [onConfirm])
  const validate = useCallback(
    (values) => {
      const errors = {}
      if (!values.value) {
        errors.value = 'Required'
      }
      return errors
    },
    [],
  )

  return (
    <Dialog
      open={!!open}
      onClose={onClose}
      disableAutoFocus
      fullScreen={fullscreen}
      aria-labelledby="alert-dialog-title"
      aria-describedby="alert-dialog-description"
      {...props}
    >
      <Formik initialValues={initialValues} validate={validate} onSubmit={handleSubmit}>
        {({ isValid, dirty, isSubmitting }) => (
          <Form>
            <DialogTitle>{title}</DialogTitle>
            <DialogContent>
              {subheading && (
                <DialogContentText variant="body1">
                  {subheading}
                </DialogContentText>
              )}
              <Field name="value">
                {props => (
                  <TextField
                    fullWidth
                    margin="dense"
                    label={fieldTitle}
                    type={fieldType}
                    inputRef={e => e && !dirty && e.select()}
                    autoFocus
                    {...fieldToTextField(props)}
                  />
                )}
              </Field>
            </DialogContent>

            <DialogActions>
              <Button onClick={onClose} color="primary">
                <Trans i18nKey="common.actions.cancel" />
              </Button>
              <Button
                type="submit"
                variant="contained"
                color="primary"
                disabled={!isValid || isSubmitting}
              >
                {confirmLabel}
              </Button>
            </DialogActions>
          </Form>
        )}
      </Formik>
    </Dialog>
  )
}

FieldDialog.propTypes = {
  open: PropTypes.bool,
  title: PropTypes.oneOfType([PropTypes.string, PropTypes.node]),
  subheading: PropTypes.oneOfType([PropTypes.string, PropTypes.node]),
  fieldTitle: PropTypes.oneOfType([PropTypes.string, PropTypes.node]),
  fieldType: PropTypes.string,
  fieldValue: PropTypes.string,
  confirmLabel: PropTypes.oneOfType([PropTypes.string, PropTypes.node]),
  onClose: PropTypes.func,
  onConfirm: PropTypes.func,
}

FieldDialog.defaultProps = {
  open: false,
  fieldTitle: '',
  fieldType: 'text',
  confirmLabel: <Trans i18nKey="common.actions.confirm" />,
  fieldValue: 'Untitled',
}

export default FieldDialog
