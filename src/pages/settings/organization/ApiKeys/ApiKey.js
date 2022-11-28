import React, { useState, useEffect, useCallback, useMemo } from 'react'
import PropTypes from 'prop-types'
import { inject, Observer } from 'mobx-react'
import { compose } from 'recompose'
import cn from 'classnames'
import { Trans, useTranslation } from 'react-i18next'
import { Formik, Form, Field } from 'formik'
import { withRouter, Redirect } from 'react-router-dom'
import { makeStyles } from '@material-ui/core/styles'
import Typography from '@material-ui/core/Typography'
import { TextField, Divider } from '@material-ui/core'
import { ApiKeySchema } from 'core/helpers/validations'
import { fieldToTextField, fieldToPanelField } from 'core/helpers/form'
import { toJson, formatDistanceToNow, pick } from 'core/helpers/common'
import Button from 'components/Button'
import ErrorBoundary from 'components/ErrorBoundary'
import { Panel, PanelHeader, PanelItem, PanelField } from 'components/Panel'
import { openConfirmDialog } from 'components/ConfirmationDialog'
import ClipboardField from 'components/ClipboardField'
import Switch from 'components/Switch'
import Loader from 'components/Loader'
import BackButton from 'components/BackButton'
import SettingsPageHeader from 'pages/settings/components/settingsPageHeader'
import ScopeSelector from './components/ScopeSelector'
import RestrictionPanel from './components/RestrictionPanel'

const ROUTE_API_KEYS = '/settings/organization/api-keys'

const useStyles = makeStyles((theme) => ({
  content: {
    paddingBottom: 25,
    position: 'relative',
  },
  loadingMask: {
    textAlign: 'center',
    marginTop: '20%',
  },
  button: {
    marginRight: theme.spacing(1),
  },
  actionBar: {
    marginTop: theme.spacing(2),
  },
  divider: {
    margin: theme.spacing(2, 0),
  },
}))

const ApiKey = ({
  profile,
  apiKey,
  apiKeyState,
  match,
  getApiKeys,
  getApiKey,
  updateApiKey,
  updateApiKeyState,
  deleteApiKey,
}) => {
  const classes = useStyles()
  const { t } = useTranslation()
  const [error, setError] = useState(null)
  const [loading, setLoading] = useState('')
  const [redirect, setRedirect] = useState(null)
  const [csActive, setCsActive] = useState({ saving: false, saved: false })

  const loadData = useCallback(async () => {
    try {
      setLoading('Loading API Key')
      await getApiKey(match.params.apiKey)
    } catch (err) {
      console.error(err)
      setError(err)
    } finally {
      setLoading('')
    }
  }, [getApiKey, match])

  const handleUpdateApiKey = useCallback(
    async (values, { setSubmitting }) => {
      setSubmitting(false)
      openConfirmDialog({
        title: <Trans i18nKey="organization.apiKeys.details.confirmUpdate.title" />,
        message: <Trans i18nKey="organization.apiKeys.details.confirmUpdate.description" />,
        onConfirm: async () => {
          try {
            const payload = {
              ...values,
              scopes: values.scopes.join(','),
              ipRestrictions: values.ipRestrictions.join(','),
              referrerRestrictions: values.referrerRestrictions.join(','),
            }
            setSubmitting(true)
            await updateApiKey(apiKey.id, payload)
            await getApiKey(match.params.apiKey)
          } finally {
            setSubmitting(false)
          }
        },
      })
    },
    [apiKey, getApiKey, match.params.apiKey, updateApiKey],
  )

  useEffect(() => {
    loadData()
  }, [loadData])

  const handleDeleteApiKey = useCallback(
    (apiKey) => () => {
      openConfirmDialog({
        title: 'Delete Api Key?',
        message:
          'Are you sure you want to revoke this key? This will immediately remove and suspend its credentials',
        destructive: true,
        onConfirm: async () => {
          setLoading('Deleting API key')
          try {
            await deleteApiKey(apiKey)
            setRedirect(ROUTE_API_KEYS)
          } finally {
            setLoading('')
          }
        },
      })
    },
    [deleteApiKey],
  )

  const onChangeActiveStatus = useCallback(
    async (e, active) => {
      try {
        setCsActive({ saving: true, saved: false })
        await updateApiKeyState(apiKey.id, active)
        setCsActive({ saving: false, saved: true })
      } catch (err) {
        setCsActive({ saving: false, saved: false, error: err.message })
      }
    },
    [apiKey, updateApiKeyState],
  )

  const initialValues = useMemo(() => {
    if (!apiKey) {
      const values = ApiKeySchema().cast({
        scopes: [],
        jwtApiKey: '',
        ipRestrictions: [],
        referrerRestrictions: [],
        active: false,
      })
      return values
    }
    const values = toJson(apiKey)
    values.scopes = values.scopes ? values.scopes.split(',') : []
    values.ipRestrictions = values.ipRestrictions ? values.ipRestrictions.split(',') : []
    values.referrerRestrictions = values.referrerRestrictions
      ? values.referrerRestrictions.split(',')
      : []
    return ApiKeySchema().cast(
      pick(values, 'name', 'active', 'scopes', 'ipRestrictions', 'referrerRestrictions'),
    )
  }, [apiKey])

  if (redirect) {
    return <Redirect to={redirect} />
  }
  return (
    <Observer>
      {() => (
        <div className={cn(classes.content)}>
          <Loader content={loading} active={!!loading} backdrop />
          <ErrorBoundary error={error}>
            <BackButton label="Back to API keys" to={ROUTE_API_KEYS} />
            <SettingsPageHeader title={<Trans i18nKey="organization.apiKeys.details.title" />} />
            <Typography variant="body1" paragraph>
              <Trans i18nKey="organization.apiKeys.details.description" />
            </Typography>

            <Formik
              enableReinitialize
              initialValues={initialValues}
              validationSchema={ApiKeySchema()}
              onSubmit={handleUpdateApiKey}
            >
              {({ values, dirty, isValid, isSubmitting, handleReset }) => (
                <Form>
                  <Panel variant="outlined">
                    <PanelHeader title="Details" />
                    <Field name="name">
                      {(props) => (
                        <PanelField
                          flexibleControlStateSize
                          required
                          placeholder={t('common.instructions.provideName')}
                          label="Name"
                          help="Human readable name of your API key."
                          alignRight={false}
                          visible
                          {...fieldToPanelField(props)}
                          field={
                            <TextField
                              fullWidth
                              size="small"
                              margin="none"
                              variant="outlined"
                              {...fieldToTextField(props)}
                              helperText=""
                            />
                          }
                        />
                      )}
                    </Field>
                    <Field name="active">
                      {(props) => (
                        <PanelField
                          label="Active"
                          help="Accept events from this key? This may be used to temporarily suspend a key."
                          isSaved={csActive.saved}
                          isSaving={csActive.saving}
                          {...fieldToPanelField(props, { error: csActive.error })}
                          field={
                            <Switch
                              disableGutters
                              onChange={onChangeActiveStatus}
                              checked={apiKeyState}
                            />
                          }
                        />
                      )}
                    </Field>
                    <PanelField label="Created">
                      {apiKey && formatDistanceToNow(apiKey.createdAt, { addSuffix: true })}
                    </PanelField>
                    {apiKey && apiKey.updatedAt && (
                      <PanelField label="Updated">
                        {formatDistanceToNow(apiKey.updatedAt, { addSuffix: true })}
                      </PanelField>
                    )}
                  </Panel>

                  <Panel variant="outlined">
                    <PanelHeader title="API Token" />
                    <PanelItem>
                      <ClipboardField
                        id="jwtApiKey"
                        fullWidth
                        size="small"
                        margin="none"
                        variant="outlined"
                        value={apiKey ? apiKey.jwtApiKey : ''}
                      />
                    </PanelItem>
                  </Panel>

                  <Panel variant="outlined">
                    <PanelHeader title="Permissions" />
                    <ScopeSelector values={values} />
                  </Panel>

                  <RestrictionPanel
                    values={values}
                    title="IP Restrictions"
                    name="ipRestrictions"
                    placeholder="Enter an IP address or CIDR, e.g., 192.168.1.1/42"
                  />

                  <RestrictionPanel
                    values={values}
                    title="Referrer Restrictions"
                    name="referrerRestrictions"
                    placeholder="Enter a host name without protocol, e.g., example.com"
                  />

                  <div className={classes.actionBar}>
                    <Button
                      color="primary"
                      onClick={handleReset}
                      className={classes.button}
                      disabled={!dirty || isSubmitting}
                    >
                      <Trans i18nKey="common.actions.reset" />
                    </Button>
                    <Button
                      type="submit"
                      variant="contained"
                      color="primary"
                      className={classes.button}
                      busy={isSubmitting}
                      disabled={!isValid || !dirty}
                    >
                      <Trans i18nKey="common.actions.save" />
                    </Button>
                  </div>
                </Form>
              )}
            </Formik>
            <Divider className={classes.divider} />
            <Panel variant="outlined" destructive>
              <PanelHeader title="Revoke Key" />
              <PanelField
                label="Revoke Key"
                help="Revoking this key will immediately remove and suspend the credentials. This action is irreversible."
              >
                <Button destructive color="primary" onClick={handleDeleteApiKey(apiKey)}>
                  Revoke Key
                </Button>
              </PanelField>
            </Panel>
          </ErrorBoundary>
        </div>
      )}
    </Observer>
  )
}

ApiKey.propTypes = {
  profile: PropTypes.object,
  apiKey: PropTypes.object,
  apiKeyState: PropTypes.bool,
  getApiKeys: PropTypes.func.isRequired,
  getApiKey: PropTypes.func.isRequired,
  updateApiKey: PropTypes.func.isRequired,
  updateApiKeyState: PropTypes.func.isRequired,
  deleteApiKey: PropTypes.func.isRequired,
}

const mapStateToProps = (stores) => ({
  profile: stores.userStore.profile,
  apiKey: stores.apiKeyStore.item,
  apiKeyState: stores.apiKeyStore.activeState,
  getApiKeys: stores.apiKeyStore.list,
  getApiKey: stores.apiKeyStore.get,
  updateApiKey: stores.apiKeyStore.update,
  updateApiKeyState: stores.apiKeyStore.updateState,
  deleteApiKey: stores.apiKeyStore.destroy,
})
export default compose(inject(mapStateToProps), withRouter)(ApiKey)
