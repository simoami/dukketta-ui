import React, { useCallback, useState, useEffect } from 'react'
import PropTypes from 'prop-types'
import Typography from '@material-ui/core/Typography'
import { Formik, Form, Field } from 'formik'
import { inject } from 'mobx-react'
import { makeStyles, withStyles } from '@material-ui/core/styles'
import Grid from '@material-ui/core/Grid'
import TextField from '@material-ui/core/TextField'
import InputAdornment from '@material-ui/core/InputAdornment'
import CheckCircleIcon from '@material-ui/icons/CheckCircle'
import { fieldToTextField } from 'core/helpers/form'
import Button from 'components/Button'
import PasswordStrength from 'components/PasswordStrength'
import NotificationBar from 'components/NotificationBar'
import { compose } from 'recompose'
import { ChangePasswordSchema } from 'core/helpers/validations'
import { Trans } from 'react-i18next'
import EmptyState from 'components/EmptyState'
import HelpIcon from 'components/HelpIcon'
import OTPDialog from './OTPDialog'
import Disable2FADialog from './Disable2FADialog'
import BackupCodesDialog from './BackupCodesDialog'

const DangerButton = withStyles(theme => ({
  root: {
    color: theme.palette.error.main,
    borderColor: theme.palette.error.main,
    backgroundColor: 'transparent',
    '&:hover': {
      color: theme.palette.error.dark,
      borderColor: theme.palette.error.dark,
      backgroundColor: 'transparent',
    },
  },
}))(Button)

const useStyles = makeStyles(theme => ({
  content: theme.mixins.gutters({
    paddingTop: 25,
    paddingBottom: 25,
  }),
  sectionTitle: {
    marginBottom: theme.spacing(2),
    '&:not(:first-child)': {
      marginTop: theme.spacing(6),
    },
  },
  sectionContent: {
    [theme.breakpoints.up('md')]: {
      width: '50%',
    },
  },
  actionBar: {
    marginTop: theme.spacing(2),
  },
  button: {
    marginLeft: theme.spacing(1),
  },
  mfaStatus: {
    display: 'flex',
    alignItems: 'center',
  },
  checkIcon: {
    color: theme.palette.success.dark,
    marginRight: theme.spacing(1 / 2),
    background: 'white',
    borderRadius: '50%',
    width: 26,
    height: 26,
  },
  fieldWrapper: {
    position: 'relative',
  },
  loadingMask: {
    textAlign: 'center',
    marginTop: '20%',
  },
  mfaContainer: {
    display: 'flex',
    [theme.breakpoints.up('lg')]: {
      width: '50%',
    },
  },
}))

const Password = ({ profile, getProfile, enable2FA, verify2FA, disable2FA, getBackupCodes, changePassword }) => {
  const classes = useStyles()
  const [error, setError] = useState(null)
  const [loading, setLoading] = useState('')
  const [isSubmitting2FA, setIsSubmitting2FA] = useState(false)
  const [qrCode, setQrCode] = useState('')
  const [secret, setSecret] = useState('')
  const [showOTP, setShowOTP] = useState(false)
  const [showDisable2FA, setShowDisable2FA] = useState(false)
  const [showBackupCodes, setShowBackupCodes] = useState(false)
  const twoFactorEnabled = !!(profile && profile.twoFactorEnabled)

  const handleChangePassword = useCallback(async (values, { setSubmitting, resetForm }) => {
    const { currentPassword, newPassword } = values
    setError(null)
    setLoading('Updating your password')
    try {
      await changePassword(currentPassword, newPassword)
      resetForm()
    } catch (err) {
      if (err.response.status === 401) {
        setError('Current password invalid')
      } else if (err.response.status === 400) {
        setError('Please check the password requirements below')
      } else {
        setError('Failed to change password')
      }
    } finally {
      setSubmitting(false)
      setLoading('')
    }
  }, [changePassword])

  const handleEnable2FA = useCallback(async () => {
    setIsSubmitting2FA(true)
    const { qrCode, secret } = await enable2FA()
    setQrCode(qrCode)
    setSecret(secret)
    setShowOTP(true)
    setIsSubmitting2FA(false)
  }, [enable2FA])

  const handleVerify2FA = useCallback(async (code) => {
    setLoading('Enabling 2FA')
    try {
      await verify2FA(code)
      setShowBackupCodes(true)
      await getProfile()
    } finally {
      setLoading('')
      setIsSubmitting2FA(false)
    }
  }, [getProfile, verify2FA])

  const handleShowDisable2FA = useCallback(() => setShowDisable2FA(true), [])
  const handleDisable2FA = useCallback(async () => {
    setIsSubmitting2FA(true)
    setLoading('Disabling 2FA')
    try {
      await disable2FA()
      await getProfile()
    } finally {
      setLoading('')
      setShowDisable2FA(false)
      setIsSubmitting2FA(false)
    }
  }, [disable2FA, getProfile])

  const handleCloseOTP = useCallback(() => setShowOTP(false), [])
  const handleCloseDisable2FA = useCallback(() => setShowDisable2FA(false), [])
  const handleCloseBackupCodes = useCallback(() => setShowBackupCodes(false), [])

  const initialValues = {
    currentPassword: '',
    newPassword: '',
    repeatNewPassword: '',
  }

  useEffect(() => {
    !profile && getProfile()
  }, [getProfile, profile])

  return (
    <div className={classes.content}>
      <Formik
        initialValues={initialValues}
        validationSchema={ChangePasswordSchema()}
        onSubmit={handleChangePassword}
      >
        {({ values, dirty, isSubmitting }) => (
          <>
            {loading && <EmptyState header={loading} isLoading className={classes.loadingMask} />}
            {!loading && (
              <Form>
                <Typography variant="h6" className={classes.sectionTitle}>
                  <Trans i18nKey="account.password.section.changePassword" />
                </Typography>

                <Grid container spacing={3} className={classes.sectionContent}>
                  {error && (
                    <Grid item xs={12}>
                      <NotificationBar
                        type="error"
                        disableGutters
                        message={error}
                        effect="scale"
                      />
                    </Grid>
                  )}
                  <Grid item xs={12}>
                    <Field name="currentPassword">
                      {props => (
                        <TextField
                          fullWidth
                          margin="none"
                          type="password"
                          label={
                            <Trans i18nKey="account.password.currentPassword" />
                          }
                          placeholder="Enter your current password"
                          {...fieldToTextField(props)}
                        />
                      )}
                    </Field>
                  </Grid>
                  <Grid item xs={12}>

                    <Field name="newPassword">
                      {props => (
                        <TextField
                          fullWidth
                          margin="none"
                          type="password"
                          label={
                            <Trans i18nKey="account.password.newPassword" />
                          }
                          InputProps={{
                            endAdornment: (
                              <InputAdornment position="end" disableTypography>
                                {values.newPassword && (
                                  <PasswordStrength
                                    value={values.newPassword}
                                  />
                                )}
                              </InputAdornment>
                            ),
                          }}
                          placeholder="Enter your current password"
                          {...fieldToTextField(props)}
                          helperText="We recommend at least 6 characters with one or more uppercase, one or more lowercase, one or more numbers, one or more special characters. Avoid common words"
                        />
                      )}
                    </Field>
                  </Grid>
                  <Grid item xs={12}>
                    <Field name="repeatNewPassword">
                      {props => (
                        <TextField
                          fullWidth
                          margin="none"
                          type="password"
                          label={
                            <Trans i18nKey="account.password.repeatNewPassword" />
                          }
                          placeholder="Enter your new password again"
                          {...fieldToTextField(props)}
                        />
                      )}
                    </Field>
                  </Grid>
                </Grid>

                <div className={classes.actionBar}>
                  <Button
                    variant="contained"
                    color="primary"
                    type="submit"
                    busy={isSubmitting}
                    disabled={!dirty}
                  >
                    <Trans i18nKey="account.password.updatePassword" />
                  </Button>
                </div>

                <Typography variant="h6" className={classes.sectionTitle}>
                  <Trans i18nKey="account.password.section.2fa" />
                </Typography>

                <div className={classes.mfaContainer}>
                  <Typography variant="body1" paragraph>
                    <Trans i18nKey="account.password.section.2fa.summary" />
                  </Typography>
                </div>
                <div className={classes.mfaContainer}>
                  <div style={{ flex: 1 }}>
                    {twoFactorEnabled
                      ? (
                        <div className={classes.mfaStatus}>
                          <CheckCircleIcon className={classes.checkIcon} />
                          <Typography variant="body1">
                            <Trans i18nKey="account.password.section.2fa.status.enabled" />
                          </Typography>
                        </div>
                      )
                      : (<Typography variant="body1"><Trans i18nKey="account.password.section.2fa.status.disabled" /></Typography>)}
                  </div>
                  <div>
                    {twoFactorEnabled && (<Button variant="outlined" className={classes.button} onClick={() => setShowBackupCodes(true)}><Trans i18nKey="account.password.section.2fa.action.viewCodes" /></Button>)}
                    {twoFactorEnabled && (
                      <DangerButton
                        variant="outlined"
                        className={classes.button}
                        busy={isSubmitting2FA}
                        disabled={isSubmitting2FA}
                        onClick={handleShowDisable2FA}
                      >
                        <Trans i18nKey="account.password.section.2fa.action.disable" />
                      </DangerButton>)}
                    {!twoFactorEnabled && (
                      <Button
                        variant="outlined"
                        className={classes.button}
                        type="submit"
                        color="secondary"
                        busy={isSubmitting2FA}
                        disabled={isSubmitting2FA}
                        onClick={handleEnable2FA}
                      >
                        <Trans i18nKey="account.password.section.2fa.action.enable" />
                      </Button>
                    )}
                  </div>

                </div>

              </Form>
            )}
          </>
        )}
      </Formik>
      <OTPDialog open={showOTP} qrCode={qrCode} secret={secret} onClose={handleCloseOTP} onSubmit={handleVerify2FA} />
      <Disable2FADialog open={showDisable2FA} onConfirm={handleDisable2FA} onClose={handleCloseDisable2FA} />
      <BackupCodesDialog open={showBackupCodes} onClose={handleCloseBackupCodes} />
    </div>
  )
}

Password.propTypes = {
  profile: PropTypes.object,
  getProfile: PropTypes.func.isRequired,
  enable2FA: PropTypes.func.isRequired,
  verify2FA: PropTypes.func.isRequired,
  disable2FA: PropTypes.func.isRequired,
  changePassword: PropTypes.func.isRequired,
}

const mapStateToProps = stores => ({
  profile: stores.userStore.profile,
  getProfile: stores.userStore.getProfile,
  enable2FA: stores.userStore.enable2FA,
  verify2FA: stores.userStore.verify2FA,
  disable2FA: stores.userStore.disable2FA,
  changePassword: stores.userStore.changePassword,
})

export default compose(
  inject(mapStateToProps)
)(Password)
