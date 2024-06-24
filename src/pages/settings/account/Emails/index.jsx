import React, { useCallback, useEffect, useState } from 'react'
import { Field, Formik, Form } from 'formik'
import { Trans, useTranslation } from 'react-i18next'
import { makeStyles } from '@material-ui/core/styles'
import { TextField, InputAdornment, IconButton } from '@material-ui/core'
import KeyboardReturnIcon from '@material-ui/icons/KeyboardReturn'
import { Panel, PanelHeader, PanelAlert, PanelField, PanelItem } from '@/components/Panel'
import ErrorBoundary from '@/components/ErrorBoundary'
import Loader from '@/components/Loader'
import SettingsPageHeader from '@/pages/settings/components/settingsPageHeader'
import { fieldToPanelField, fieldToTextField } from '@/core/helpers/form'
import { useEmails, useCreateEmail } from '@/core/api/users'
import EmailList from './EmailList'

const useStyles = makeStyles((theme) => ({
  toolbar: {
    margin: theme.spacing(1, 0),
  },
  button: {
    marginRight: theme.spacing(1),
  },
  actionBar: {
    marginTop: theme.spacing(2),
  },
  content: {
    paddingBottom: 25,
    position: 'relative',
  },
}))

function EmailAddresses() {
  const classes = useStyles()
  const { t } = useTranslation()
  const [loading, setLoading] = useState('')
  const emails = useEmails('me')
  const createEmail = useCreateEmail('me')
  useEffect(() => {
    if (createEmail.isLoading) {
      setLoading('Adding new email')
    } else if (emails.isLoading) {
      setLoading('Loading emails')
    } else {
      setLoading('')
    }
  }, [emails.isLoading, createEmail.isLoading])

  const handleAddEmail = useCallback(
    async (values, { setSubmitting, resetForm }) => {
      setSubmitting(false)
      await createEmail.mutate(values.email)
      resetForm()
    },
    [createEmail],
  )

  return (
    <div className={classes.content}>
      <Loader content={loading} active={!!loading} backdrop />
      <ErrorBoundary error={emails.error || createEmail.error}>
        <SettingsPageHeader title={<Trans i18nKey="account.emails.section.emailAddresses" />} />
        <Panel variant="outlined">
          <PanelHeader title={<Trans i18nKey="account.emails.section.emailAddresses" />} />
          <PanelAlert type="info">
            <Trans i18nKey="account.emails.description" />
          </PanelAlert>
          <PanelItem disablePadding>
            <EmailList />
          </PanelItem>
        </Panel>

        <Formik initialValues={{ email: '' }} onSubmit={handleAddEmail}>
          {({ handleSubmit }) => (
            <Form>
              <Panel variant="outlined">
                <PanelHeader title={<Trans i18nKey="account.emails.section.addEmail" />} />
                <Field name="email">
                  {(props) => (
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
  )
}

export default EmailAddresses
