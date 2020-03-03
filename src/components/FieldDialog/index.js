import React from 'react'
import PropTypes from 'prop-types'
import useMediaQuery from '@material-ui/core/useMediaQuery'
import { FormattedMessage } from 'react-intl'
import { Field, Form, Formik } from 'formik'
import { fieldToTextField } from 'core/helpers/form'
import TextField from '@material-ui/core/TextField'
import Button from '@material-ui/core/Button'
import Dialog from '@material-ui/core/Dialog'
import DialogContent from '@material-ui/core/DialogContent'
import DialogContentText from '@material-ui/core/DialogContentText'
import DialogActions from '@material-ui/core/DialogActions'
import DialogTitle from '@material-ui/core/DialogTitle'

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
  const onSubmit = (values, { setSubmitting }) => {
    onConfirm && onConfirm(values.value)
    setSubmitting(false)
  }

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
      <Formik initialValues={initialValues} onSubmit={onSubmit}>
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
                <FormattedMessage id="common.actions.cancel" />
              </Button>
              <Button
                type="submit"
                variant="contained"
                color="primary"
                disabled={!isValid || !dirty || isSubmitting}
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
  confirmLabel: <FormattedMessage id="common.actions.confirm" />,
  fieldValue: 'Untitled',
}

export default FieldDialog
