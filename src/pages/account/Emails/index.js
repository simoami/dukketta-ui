import React, { useCallback, useEffect, useState } from 'react'
import PropTypes from 'prop-types'
import { inject, Observer } from 'mobx-react'
import { compose } from 'recompose'
import Typography from '@material-ui/core/Typography'
import { makeStyles } from '@material-ui/core/styles'
import { Trans, useTranslation } from 'react-i18next'
import { TextField, InputAdornment, IconButton } from '@material-ui/core'
import { fieldToPanelField, fieldToTextField } from 'core/helpers/form'
import KeyboardReturnIcon from '@material-ui/icons/KeyboardReturn'
import { Panel, PanelHeader, PanelAlert, PanelField, PanelItem } from 'components/Panel'
import { Field, Formik, Form } from 'formik'
import ErrorBoundary from 'components/ErrorBoundary'
import Loader from 'components/Loader'
import EmailList from './EmailList'

const useStyles = makeStyles(theme => ({
  sectionTitle: {
    margin: theme.spacing(3.5, 0),
  },
  toolbar: {
    margin: theme.spacing(1, 0),
  },
  button: {
    marginRight: theme.spacing(1),
  },
  actionBar: {
    marginTop: theme.spacing(2),
  },
  content: theme.mixins.gutters({
    paddingBottom: 25,
    position: 'relative',
  }),
}))

function EmailAddresses({ emails, getEmails, addEmail }) {
  const classes = useStyles()
  const { t } = useTranslation()
  const [error, setError] = useState(null)
  const [loading, setLoading] = useState('')
  const loadData = useCallback(async () => {
    try {
      setLoading('Loading emails')
      await getEmails('me')
    } catch (err) {
      setError(err)
    } finally {
      setLoading('')
    }
  }, [getEmails])

  const handleAddEmail = useCallback(async (values, { setSubmitting }) => {
    try {
      setSubmitting(false)
      setLoading('Adding new email')
      await addEmail('me', values.email)
      await getEmails('me')
    } catch (err) {
      setError(err)
    } finally {
      setLoading('')
    }
  }, [addEmail, getEmails])

  useEffect(() => {
    loadData()
  }, [loadData])

  return (
    <Observer>
      {() => (
        <div className={classes.content}>
          {loading && <Loader content={loading} backdrop />}
          <ErrorBoundary error={error}>
            <Typography variant="h5" className={classes.sectionTitle}>
              <Trans i18nKey="account.emails.section.emailAddresses" />
            </Typography>
            <Panel variant="outlined">
              <PanelHeader title={<Trans i18nKey="account.emails.section.emailAddresses" />} />
              <PanelAlert type="info"><Trans i18nKey="account.emails.description" /></PanelAlert>
              <PanelItem disablePadding>
                <EmailList emails={emails} />
              </PanelItem>
            </Panel>

            <Formik
              initialValues={{ email: '' }}
              onSubmit={handleAddEmail}
            >
              {({ handleSubmit }) => (
                <Form>
                  <Panel variant="outlined">
                    <PanelHeader title={<Trans i18nKey="account.emails.section.addEmail" />} />
                    <Field name="email">
                      {props => (
                        <PanelField
                          label={<Trans i18nKey="account.emails.email.name" />}
                          help={<Trans i18nKey="account.emails.email.name.description" />}
                          placeholder={t('account.emails.email.name.placeholder')}
                          {...fieldToPanelField(props)}
                          field={
                            <TextField
                              fullWidth
                              size="small"
                              margin="none"
                              variant="outlined"
                              InputProps={{
                                endAdornment: (
                                  <InputAdornment position="end" disableTypography>
                                    <IconButton onClick={handleSubmit}>
                                      <KeyboardReturnIcon />
                                    </IconButton>
                                  </InputAdornment>
                                ),
                              }}
                              {...fieldToTextField(props)}
                              helperText=""
                            />
                          }
                        />
                      )}
                    </Field>
                  </Panel>
                </Form>
              )}
            </Formik>
          </ErrorBoundary>
        </div>
      )}
    </Observer>
  )
}

EmailAddresses.propTypes = {
  emails: PropTypes.array,
  getEmails: PropTypes.func.isRequired,
  addEmail: PropTypes.func.isRequired,
}

const mapStateToProps = stores => ({
  emails: stores.userStore.emails,
  getEmails: stores.userStore.getEmails,
  addEmail: stores.userStore.addEmail,
})

export default compose(inject(mapStateToProps))(EmailAddresses)
