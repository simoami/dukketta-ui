import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import PropTypes from 'prop-types'
import { inject, Observer } from 'mobx-react'
import { compose } from 'recompose'
import { Trans } from 'react-i18next'
import { makeStyles } from '@material-ui/core/styles'
import { Field, Form, Formik } from 'formik'
import { fieldToTextField, fieldToCheckbox } from 'core/helpers/form'
import { EntitySchema } from 'core/helpers/validations'
// Components
import useMediaQuery from '@material-ui/core/useMediaQuery'
import Dialog from '@material-ui/core/Dialog'
import DialogContent from '@material-ui/core/DialogContent'
import DialogActions from '@material-ui/core/DialogActions'
import DialogTitle from '@material-ui/core/DialogTitle'
import Grid from '@material-ui/core/Grid'
import TextField from '@material-ui/core/TextField'
import Checkbox from '@material-ui/core/Checkbox'
import FormControlLabel from '@material-ui/core/FormControlLabel'
import Typography from '@material-ui/core/Typography'
import Button from 'components/Button'
import { notifyError } from 'components/Notifications'
import { extractError } from 'core/helpers/common'
import { useCreateEntity, useUpdateEntity } from 'core/api/entities'

const useStyles = makeStyles((theme) => ({
  radioRow: {
    marginTop: theme.spacing(1),
    marginBottom: theme.spacing(1 / 2),
  },
  sectionTitle: {
    margin: theme.spacing(3.5, 0),
  },
}))

let openFn

const EntityModal = ({ viewStore, ...props }) => {
  const classes = useStyles()
  const fullscreen = useMediaQuery((theme) => theme.breakpoints.down('xs'))
  const [open, setOpen] = useState(false)
  const confirmFn = useRef(null)
  const projectIdRef = useRef(null)
  const entityRef = useRef(null)
  const { mutate: createEntity } = useCreateEntity()
  const { mutate: updateEntity } = useUpdateEntity()

  const isNew = !entityRef.current?.id
  const initialValues = useMemo(
    () => EntitySchema().cast(entityRef.current || { projectId: projectIdRef.current || '' }),
    [entityRef, projectIdRef],
  )

  const handleClose = useCallback(() => {
    setOpen(false)
    confirmFn.current = null
  }, [])

  const openModal = useCallback(({ projectId, entity, onConfirm }) => {
    setOpen(true)
    projectIdRef.current = projectId
    entityRef.current = entity
    confirmFn.current = onConfirm
  }, [])

  useEffect(() => {
    openFn = openModal
  }, [openModal])

  const handleSubmit = useCallback(
    async (values, { setSubmitting }) => {
      try {
        const entity = await (values.id ? updateEntity : createEntity)(values)
        setOpen(false)
        typeof confirmFn.current === 'function' && confirmFn.current(entity)
      } catch (err) {
        notifyError(extractError(err))
        throw err
      } finally {
        setSubmitting(false)
      }
    },
    [createEntity, updateEntity],
  )

  return (
    <Observer>
      {() => (
        <Dialog
          open={open}
          modal="true"
          fullScreen={fullscreen}
          aria-labelledby="add-edit-entity-dialog"
          onClose={handleClose}
          {...props}
        >
          <DialogTitle>Add Entity</DialogTitle>
          {/* { error && */}
          {/* <NotificationBar type="error" message={ error } effect="scale" /> */}
          {/* } */}
          <Formik
            enableReinitialize
            initialValues={initialValues}
            validationSchema={EntitySchema()}
            onSubmit={handleSubmit}
          >
            {({ dirty, isValid, isSubmitting }) => (
              <Form>
                <DialogContent>
                  <Grid container spacing={3}>
                    <Grid item xs={12} md={6}>
                      <Field name="name">
                        {(props) => (
                          <TextField
                            fullWidth
                            autoFocus
                            margin="none"
                            size="small"
                            variant="outlined"
                            label="Name"
                            placeholder="Give the entity a name"
                            {...fieldToTextField(props)}
                          />
                        )}
                      </Field>
                    </Grid>
                    <Grid item xs={12} md={6}>
                      <Field name="description">
                        {(props) => (
                          <TextField
                            fullWidth
                            margin="none"
                            size="small"
                            variant="outlined"
                            multiline
                            rowsMax={4}
                            label="Description"
                            placeholder="Optionally give a description"
                            {...fieldToTextField(props)}
                          />
                        )}
                      </Field>
                    </Grid>
                  </Grid>
                  {isNew && (
                    <Typography variant="h6" className={classes.sectionTitle}>
                      <Trans i18nKey="common.labels.options" />
                    </Typography>
                  )}
                  {isNew && (
                    <Grid container spacing={3}>
                      <Grid item xs={12}>
                        <Field name="createDefaultGroup">
                          {(props) => (
                            <FormControlLabel
                              className={classes.radioRow}
                              value="true"
                              control={<Checkbox {...fieldToCheckbox(props)} />}
                              label={<Trans i18nKey="projects.addEntity.defaultGroup" />}
                            />
                          )}
                        </Field>
                      </Grid>
                    </Grid>
                  )}
                </DialogContent>
                <DialogActions>
                  <Button color="primary" onClick={handleClose} disabled={isSubmitting}>
                    <Trans i18nKey="common.actions.cancel" />
                  </Button>
                  <Button
                    variant="contained"
                    color="primary"
                    type="submit"
                    disabled={!isValid || !dirty}
                    busy={isSubmitting}
                  >
                    {isNew ? (
                      <Trans i18nKey="common.actions.create" />
                    ) : (
                      <Trans i18nKey="common.actions.save" />
                    )}
                  </Button>
                </DialogActions>
              </Form>
            )}
          </Formik>
        </Dialog>
      )}
    </Observer>
  )
}

EntityModal.propTypes = {
  viewStore: PropTypes.object.isRequired,
}

export function open({ projectId, entity, onConfirm }) {
  openFn({ projectId, entity, onConfirm })
}

const mapStateToProps = (stores) => ({
  viewStore: stores.viewStore,
})

export default compose(inject(mapStateToProps))(EntityModal)
