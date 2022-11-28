import React, { useState, useEffect, useCallback } from 'react'
import PropTypes from 'prop-types'
import { inject, Observer } from 'mobx-react'
import { compose } from 'recompose'
import { makeStyles, withStyles } from '@material-ui/core/styles'
import Typography from '@material-ui/core/Typography'
import Button from '@material-ui/core/Button'
import Toolbar from '@material-ui/core/Toolbar'
import LinearProgress from '@material-ui/core/LinearProgress'
import AddIcon from '@material-ui/icons/AddCircleOutline'
import ErrorBoundary from 'components/ErrorBoundary'
import { Alert, AlertTitle } from '@material-ui/lab'
import { Trans } from 'react-i18next'
import Loader from 'components/Loader'
import SettingsPageHeader from 'pages/settings/components/settingsPageHeader'
import { Panel } from 'components/Panel'
import ApiKeyList from './components/ApiKeyList'
import NewApiKeyDialog from './NewApiKeyDialog'

const MeterBar = withStyles({
  root: {
    width: 100,
    height: 10,
    borderRadius: 3,
  },
  bar: {},
})(LinearProgress)

const useStyles = makeStyles((theme) => ({
  content: {
    paddingBottom: 25,
    position: 'relative',
  },
  toolbar: {
    background: 'white',
    boxShadow: '0 1px 0 rgba(0,0,0,0.04)',
    minHeight: theme.mixins.toolbar.minHeight,
    paddingRight: theme.spacing(2),
  },
  toolbar2: {
    margin: theme.spacing(1, 0),
  },
  heading: {
    display: 'flex',
    alignItems: 'center',
    minHeight: 50,
    padding: theme.spacing(0, 2),
    borderBottom: `1px solid ${theme.standards.colors.gray[200]}`,
  },
  meterBar: {
    display: 'flex',
    alignItems: 'center',
    flexGrow: 1,
  },
  bar: {
    margin: theme.spacing(0, 1),
  },
}))

const ApiKeys = ({ profile, keys, getApiKeys, createApiKey, deleteApiKey, viewStore }) => {
  const classes = useStyles()
  const [error, setError] = useState(null)
  const [loading, setLoading] = useState('')

  const [showCreateApiKey, setShowCreateApiKey] = useState(false)

  const accountPlan = profile.currentMembership?.organization ?? {}
  const { maxApiKeys = 5 } = accountPlan
  const overLimit = keys ? keys.length >= maxApiKeys : true

  const loadData = useCallback(async () => {
    try {
      setLoading('Loading API keys')
      await getApiKeys({ withArchived: true })
    } catch (err) {
      console.error(err)
      setError(err)
    } finally {
      setLoading('')
    }
  }, [getApiKeys])

  const handleAddApiKey = useCallback(async () => setShowCreateApiKey(true), [])
  const handleCloseApiKey = useCallback(async () => setShowCreateApiKey(false), [])
  const handleCreateApiKey = useCallback(
    async (data) => {
      setLoading('Creating API Key')
      try {
        data.scopes = data.scopes.join(',')
        await createApiKey(data)
        setLoading('Loading API keys')
        await getApiKeys({ withArchived: true })
      } finally {
        setLoading('')
        setShowCreateApiKey(false)
      }
    },
    [createApiKey, getApiKeys],
  )
  useEffect(() => {
    loadData()
  }, [loadData, viewStore])

  const handleDeleteApiKey = useCallback(
    async (apiKey) => {
      setLoading('Deleting API key')
      try {
        await deleteApiKey(apiKey)
        setLoading('Loading API keys')
        await getApiKeys({ withArchived: true })
      } finally {
        setLoading('')
      }
    },
    [deleteApiKey, getApiKeys],
  )
  const newApiKeyDialog = (
    <NewApiKeyDialog
      open={showCreateApiKey}
      onClose={handleCloseApiKey}
      onSubmit={handleCreateApiKey}
    />
  )

  return (
    <Observer>
      {() => (
        <div className={classes.content}>
          <Loader content={loading} active={!!loading} backdrop />
          <ErrorBoundary error={error}>
            <SettingsPageHeader title={<Trans i18nKey="organization.apiKeys.title" />} />
            <Typography variant="body1" paragraph>
              <Trans i18nKey="organization.apiKeys.description" />
            </Typography>
            {overLimit && (
              <Alert variant="standard" severity="info">
                <AlertTitle>API Key Limit</AlertTitle>
                <Typography variant="inherit">You have reached your api key limit.</Typography>
              </Alert>
            )}
            <Toolbar disableGutters className={classes.toolbar2}>
              <div className={classes.meterBar}>
                <Typography variant="subtitle1">Total Api Keys:</Typography>
                <MeterBar
                  className={classes.bar}
                  variant="determinate"
                  color="secondary"
                  value={(keys.length / maxApiKeys) * 100}
                />
                <Typography variant="body2">
                  {keys.length} of {maxApiKeys} used
                </Typography>
              </div>

              <span style={{ flex: 1 }} />
              <Button
                color="primary"
                variant="contained"
                startIcon={<AddIcon />}
                disabled={overLimit}
                onClick={handleAddApiKey}
              >
                Create Api Key
              </Button>
            </Toolbar>
            <Panel variant="outlined">
              <ApiKeyList keys={keys} onDelete={handleDeleteApiKey} />
            </Panel>
          </ErrorBoundary>
          {newApiKeyDialog}
        </div>
      )}
    </Observer>
  )
}

ApiKeys.propTypes = {
  profile: PropTypes.object,
  keys: PropTypes.arrayOf(PropTypes.object),
  getApiKeys: PropTypes.func.isRequired,
  createApiKey: PropTypes.func.isRequired,
  deleteApiKey: PropTypes.func.isRequired,
}

const mapStateToProps = (stores) => ({
  profile: stores.userStore.profile,
  keys: stores.apiKeyStore.items,
  getApiKeys: stores.apiKeyStore.list,
  createApiKey: stores.apiKeyStore.create,
  deleteApiKey: stores.apiKeyStore.destroy,
  viewStore: stores.viewStore,
})

export default compose(inject(mapStateToProps))(ApiKeys)
