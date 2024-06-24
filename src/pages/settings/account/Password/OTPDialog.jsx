import React, { useCallback } from 'react'
import PropTypes from 'prop-types'
import { Trans, useTranslation } from 'react-i18next'
import { Formik, Form, Field } from 'formik'
import { fieldToTextField } from '@/core/helpers/form'
import { OTPCodeSchema } from '@/core/helpers/validations'
import { makeStyles } from '@material-ui/core/styles'
import useMediaQuery from '@material-ui/core/useMediaQuery'
import Dialog from '@material-ui/core/Dialog'
import DialogTitle from '@material-ui/core/DialogTitle'
import DialogContent from '@material-ui/core/DialogContent'
import Grid from '@material-ui/core/Grid'
import { TextField, Typography } from '@material-ui/core'
import Button from '@/components/Button'

const useStyles = makeStyles((theme) => ({
  content: {},
  qrCode: {
    textAlign: 'center',
  },
  toLine: {
    display: 'flex',
    alignItems: 'center',
    padding: theme.spacing(0.5, 0),
    '& span': {
      marginRight: theme.spacing(1),
    },
  },
}))

const OTPDialog = ({ open, qrCode, secret, onSubmit, onClose, ...props }) => {
  const classes = useStyles()
  const fullscreen = useMediaQuery((theme) => theme.breakpoints.down('xs'))
  const { t } = useTranslation()
  const initialValues = {
    verificationCode: '',
  }
  const handleSubmit = useCallback(
    async (values, { setSubmitting }) => {
      setSubmitting(false)
      onSubmit && (await onSubmit(values.verificationCode))
      onClose()
    },
    [onClose, onSubmit],
  )

  return (
    <Dialog
      fullWidth
      maxWidth="xs"
      fullScreen={fullscreen}
      open={open}
      onClose={onClose}
      {...props}
    >
      <Formik
        initialValues={initialValues}
        validationSchema={OTPCodeSchema()}
        onSubmit={handleSubmit}
      >
        {({ values, dirty, isValid, isSubmitting }) => (
          <Form>
            <DialogTitle>Enable two-factor authentication</DialogTitle>
            <DialogContent className={classes.content}>
              <Grid container spacing={2}>
                <Grid item xs={12}>
                  <Typography variant="body1">
                    <Trans i18nKey="account.security.section.2fa.otp.summary" />
                  </Typography>
                </Grid>
                <Grid item xs={12} className={classes.qrCode}>
                  <img alt="QR code" src={qrCode} />
                  <div>
                    <code>{secret}</code>
                  </div>
                </Grid>
                <Grid item xs={12}>
                  <Typography variant="body1">
                    <Trans i18nKey="account.security.section.2fa.otp.code.instructions" />
                  </Typography>
                  <Field name="verificationCode">
                    {(props) => (
                      <TextField
                        className={classes.textField}
                        fullWidth
                        variant="outlined"
                        // color="secondary"
                        margin="normal"
                        type="number"
                        autoComplete="one-time-code"
                        placeholder={t('account.security.section.2fa.otp.code.placeholder')}
                        {...fieldToTextField(props)}
                      />
                    )}
                  </Field>
                </Grid>
                <Grid item xs={12}>
                  <Button
                    variant="contained"
                    type="submit"
                    color="secondary"
                    busy={isSubmitting}
                    disabled={!isValid || !dirty}
                  >
                    <Trans i18nKey="account.security.section.2fa.action.enable" />
                  </Button>
                </Grid>
              </Grid>
            </DialogContent>
          </Form>
        )}
      </Formik>
    </Dialog>
  )
}

OTPDialog.propTypes = {
  qrCode: PropTypes.string.isRequired,
  secret: PropTypes.string.isRequired,
  onClose: PropTypes.func.isRequired,
  onSubmit: PropTypes.func.isRequired,
}

export default OTPDialog
