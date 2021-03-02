import React, { useMemo, useEffect, useCallback, useState, Fragment } from 'react'
import PropTypes from 'prop-types'
import { inject } from 'mobx-react'
import { compose } from 'recompose'
import { Formik, Form, Field, FieldArray } from 'formik'
import { fieldToCheckbox, fieldToTextField } from 'core/helpers/form'
import { InviteMembersSchema } from 'core/helpers/validations'
import { makeStyles } from '@material-ui/core/styles'
import useMediaQuery from '@material-ui/core/useMediaQuery'
import Dialog from '@material-ui/core/Dialog'
import DialogTitle from '@material-ui/core/DialogTitle'
import DialogContent from '@material-ui/core/DialogContent'
import DialogActions from '@material-ui/core/DialogActions'
import Grid from '@material-ui/core/Grid'
import Checkbox from '@material-ui/core/Checkbox'
import Divider from '@material-ui/core/Divider'
import FormControlLabel from '@material-ui/core/FormControlLabel'
import { TextField, MenuItem, IconButton } from '@material-ui/core'
import ClearIcon from '@material-ui/icons/Clear'
import Button from 'components/Button'
import PersonAddIcon from '@material-ui/icons/Add'
import NotificationBar from 'components/NotificationBar'
import { Trans } from 'react-i18next'

const MAX_RECIPIENTS = 5

const useStyles = makeStyles(theme => ({
  content: {
    paddingTop: 0,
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

const InviteMemberDialog = ({ open, viewStore, inviteMembers, getMembers, getMembershipRoles, id, onClose: handleClose, ...props }) => {
  const classes = useStyles()
  const fullscreen = useMediaQuery(theme => theme.breakpoints.down('xs'))
  const [roles, setRoles] = useState([])
  const initialValues = useMemo(() => InviteMembersSchema().cast({
    recipients: [{ name: '', email: '' }],
    addToExistingProjects: false,
    addToFutureProjects: true,
    role: 'member',
    note: 'I\'d like to invite you to join our team on Dukketta.\nWe use Dukketta to organize finances, run forecasts, and much more.',
  }), [])

  const handleSubmit = useCallback(async (values, { setSubmitting }) => {
    try {
      await inviteMembers(values)
      await getMembers({ withArchived: true })
      handleClose()
    } finally {
      setSubmitting(false)
    }
  }, [getMembers, handleClose, inviteMembers])

  const loadData = useCallback(async () => {
    const userRoles = await getMembershipRoles()
    setRoles(userRoles.filter(r => r.slug !== 'account_owner'))
  }, [getMembershipRoles])

  useEffect(() => {
    open && loadData()
  }, [loadData, open])

  return (
    <Dialog
      fullWidth
      maxWidth="sm"
      fullScreen={fullscreen}
      open={open}
      onClose={handleClose}
      {...props}
    >
      <Formik
        initialValues={initialValues}
        validationSchema={InviteMembersSchema()}
        onSubmit={handleSubmit}
      >
        {({ values, dirty, isValid, isSubmitting }) => (
          <Form>
            <DialogTitle>Invite New Members</DialogTitle>
            <DialogContent className={classes.content}>
              <Grid container spacing={2}>
                <Grid item xs={12} container spacing={1}>

                  <FieldArray name="recipients">
                    {({ push, remove }) => (
                      <>
                        {
                          values.recipients &&
                          values.recipients.length > 0 &&
                          values.recipients.map((recipient, index) => (
                            <Fragment key={`recipient${index}.name`}>
                              <Grid item xs={5}>
                                <Field name={`recipients[${index}].name`}>
                                  {props => (
                                    <TextField
                                      fullWidth
                                      margin="dense"
                                      variant="outlined"
                                      id={`member-name-${index}`}
                                      placeholder="Name"
                                      {...fieldToTextField(props)}
                                    />
                                  )}
                                </Field>
                              </Grid>
                              <Grid item xs={index > 0 ? 6 : 7}>
                                <Field name={`recipients[${index}].email`}>
                                  {props => (
                                    <TextField
                                      fullWidth
                                      margin="dense"
                                      variant="outlined"
                                      id={`member-email-${index}`}
                                      placeholder="user@example.com"
                                      {...fieldToTextField(props)}
                                    />
                                  )}
                                </Field>
                              </Grid>
                              {index > 0 && (
                                <Grid item xs={1} container alignItems="center">
                                  <IconButton onClick={() => remove(index)}>
                                    <ClearIcon />
                                  </IconButton>
                                </Grid>
                              )}
                            </Fragment>
                          ))
                        }
                        {
                          values.recipients.length < MAX_RECIPIENTS && (
                            <Button
                              size="small"
                              startIcon={<PersonAddIcon />}
                              onClick={() => push('')}
                            >
                              Add another row
                            </Button>
                          )
                        }
                      </>
                    )}

                  </FieldArray>
                </Grid>

                <Grid item xs={12}>
                  <Divider />
                </Grid>

                <Grid item xs={12}>
                  <div>
                    <Field name="addToExistingProjects">
                      {props => (
                        <FormControlLabel
                          className={classes.radioRow}
                          value="true"
                          control={<Checkbox {...fieldToCheckbox(props)} />}
                          label="Give access to current projects"
                        />
                      )}
                    </Field>
                  </div>
                  <div>
                    <Field name="addToFutureProjects">
                      {props => (
                        <FormControlLabel
                          className={classes.radioRow}
                          value="true"
                          control={<Checkbox {...fieldToCheckbox(props)} />}
                          label="Give access to future projects"
                        />
                      )}
                    </Field>
                  </div>
                </Grid>
                <Grid item xs={12}>
                  <Divider />
                </Grid>
                <Grid item xs={12}>
                  <Field name="role">
                    {props => (
                      <TextField
                        select
                        margin="dense"
                        variant="outlined"
                        label={
                          <Trans i18nKey="common.labels.role" />
                        }
                        SelectProps={{ displayEmpty: true }}
                        InputLabelProps={{ shrink: true }}
                        {...fieldToTextField(props)}
                      >
                        {roles.map(role => (
                          <MenuItem key={`role-${role.id}`} value={role.slug}>{role.name}</MenuItem>
                        ))}
                      </TextField>
                    )}
                  </Field>
                </Grid>
                <Grid item xs={12}>
                  <NotificationBar
                    disableGutters
                    type="info"
                    message={
                      <span>
                        Existing users are gaining access to this organization immediately.<br />
                        An invitation will be sent to new users.
                      </span>
                    }
                  />
                </Grid>
              </Grid>
            </DialogContent>
            <DialogActions>
              <Button
                color="primary"
                disabled={isSubmitting}
                onClick={handleClose}
              >
                Cancel
              </Button>
              <Button
                variant="contained"
                type="submit"
                color="primary"
                busy={isSubmitting}
                disabled={!isValid || !dirty}
              >
                Add Members
              </Button>
            </DialogActions>
          </Form>
        )}
      </Formik>
    </Dialog>
  )
}

InviteMemberDialog.propTypes = {
  viewStore: PropTypes.object.isRequired,
  inviteMembers: PropTypes.func.isRequired,
  getMembers: PropTypes.func.isRequired,
}

const mapStateToProps = stores => ({
  viewStore: stores.viewStore,
  inviteMembers: stores.memberStore.invite,
  getMembers: stores.memberStore.list,
  getMembershipRoles: stores.memberStore.getMembershipRoles,
})

export default compose(
  inject(mapStateToProps),
)(InviteMemberDialog)
