import React, { useCallback } from 'react'
import PropTypes from 'prop-types'
import { Trans } from 'react-i18next'
import { Formik, Form } from 'formik'
import { makeStyles } from '@material-ui/core/styles'
import useMediaQuery from '@material-ui/core/useMediaQuery'
import Dialog from '@material-ui/core/Dialog'
import DialogTitle from '@material-ui/core/DialogTitle'
import DialogContent from '@material-ui/core/DialogContent'
import Grid from '@material-ui/core/Grid'
import Button from '@/components/Button'
import { Panel, PanelHeader, PanelItem } from '@/components/Panel'
import { Alert } from '@material-ui/lab'
import ScopeSelector from './components/ScopeSelector'

const useStyles = makeStyles((theme) => ({
  content: {},
}))

const NewApiKeyDialog = ({ open, onSubmit, onClose, ...props }) => {
  const classes = useStyles()
  const fullscreen = useMediaQuery((theme) => theme.breakpoints.down('xs'))
  const initialValues = {
    scopes: [],
  }
  const handleSubmit = useCallback(
    async (values, { setSubmitting }) => {
      setSubmitting(false)
      onClose()
      onSubmit && (await onSubmit(values))
    },
    [onClose, onSubmit],
  )

  return (
    <Dialog
      fullWidth
      maxWidth="sm"
      fullScreen={fullscreen}
      open={open}
      onClose={onClose}
      {...props}
    >
      <Formik initialValues={initialValues} onSubmit={handleSubmit}>
        {({ values, dirty, isValid, isSubmitting }) => (
          <Form>
            <DialogTitle>Create API Key</DialogTitle>
            <DialogContent className={classes.content}>
              <Panel variant="outlined">
                <PanelHeader title="API Restrictions" />
                <PanelItem disablePadding>
                  <ScopeSelector values={values} />
                </PanelItem>
              </Panel>
              <Grid container spacing={2}>
                <Grid item xs={12}>
                  <Alert variant="standard" severity="info">
                    You can add IP and referrer restrictions after creating the API key.
                  </Alert>
                </Grid>
              </Grid>
              <Grid container spacing={2}>
                <Grid item xs={12}>
                  <Button
                    variant="contained"
                    type="submit"
                    color="secondary"
                    busy={isSubmitting}
                    disabled={!isValid || !dirty}
                  >
                    <Trans i18nKey="common.actions.create" />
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

NewApiKeyDialog.propTypes = {
  onClose: PropTypes.func.isRequired,
  onSubmit: PropTypes.func.isRequired,
}

export default NewApiKeyDialog
