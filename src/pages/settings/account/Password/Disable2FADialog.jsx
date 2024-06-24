import React, { useCallback } from 'react'
import PropTypes from 'prop-types'
import useMediaQuery from '@material-ui/core/useMediaQuery'
import { Field, Form, Formik } from 'formik'
import { fieldToTextField } from '@/core/helpers/form'
import TextField from '@material-ui/core/TextField'
import Button from '@material-ui/core/Button'
import Dialog from '@material-ui/core/Dialog'
import DialogContent from '@material-ui/core/DialogContent'
import DialogActions from '@material-ui/core/DialogActions'
import DialogTitle from '@material-ui/core/DialogTitle'
import { Trans, useTranslation } from 'react-i18next'
import { Typography, withStyles } from '@material-ui/core'

const DangerButton = withStyles((theme) => ({
  root: {
    backgroundColor: theme.palette.error.main,
    color: theme.palette.common.white,
    '&:hover': {
      backgroundColor: theme.palette.error.dark,
    },
  },
}))(Button)

const Disable2FADialog = ({ open, onConfirm, onClose, ...props }) => {
  const initialValues = { value: '' }
  const fullscreen = useMediaQuery((theme) => theme.breakpoints.down('xs'))
  const { t } = useTranslation()
  const handleSubmit = useCallback(
    (values, { setSubmitting }) => {
      onConfirm && onConfirm()
      setSubmitting(false)
    },
    [onConfirm],
  )
  const validateValue = useCallback(
    (value) => {
      let error
      if (!value) {
        error = 'Required'
      } else if (value !== t('account.security.section.2fa.disableDialog.keyword')) {
        error = "value doesn't match"
      }
      return error
    },
    [t],
  )

  return (
    <Dialog
      open={!!open}
      onClose={onClose}
      disableAutoFocus
      maxWidth="xs"
      fullScreen={fullscreen}
      aria-labelledby="alert-dialog-title"
      aria-describedby="alert-dialog-description"
      {...props}
    >
      <Formik initialValues={initialValues} onSubmit={handleSubmit}>
        {({ isValid, dirty, isSubmitting }) => (
          <Form>
            <DialogTitle>
              <Trans i18nKey="account.security.section.2fa.disableDialog.title" />
            </DialogTitle>
            <DialogContent>
              <Typography variant="body1" paragraph>
                <Trans i18nKey="account.security.section.2fa.disableDialog.summary" />
              </Typography>
              <br />
              <Typography variant="body1">
                <Trans i18nKey="account.security.section.2fa.disableDialog.fieldLabel" />
              </Typography>
              <Field name="value" validate={validateValue}>
                {(props) => (
                  <TextField
                    fullWidth
                    variant="outlined"
                    margin="normal"
                    inputRef={(e) => e && !dirty && e.select()}
                    placeholder={t('account.security.section.2fa.disableDialog.placeholder')}
                    {...fieldToTextField(props)}
                  />
                )}
              </Field>
            </DialogContent>

            <DialogActions>
              <Button onClick={onClose} color="primary">
                <Trans i18nKey="account.security.section.2fa.disableDialog.cancelLabel" />
              </Button>
              <DangerButton
                variant="contained"
                type="submit"
                disabled={!isValid || !dirty || isSubmitting}
              >
                <Trans i18nKey="account.security.section.2fa.disableDialog.confirmLabel" />
              </DangerButton>
            </DialogActions>
          </Form>
        )}
      </Formik>
    </Dialog>
  )
}

Disable2FADialog.propTypes = {
  open: PropTypes.bool,
  onClose: PropTypes.func,
  onConfirm: PropTypes.func,
}

Disable2FADialog.defaultProps = {
  open: false,
}

export default Disable2FADialog
