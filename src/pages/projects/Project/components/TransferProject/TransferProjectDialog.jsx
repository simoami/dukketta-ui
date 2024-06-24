import React, { useCallback, useEffect, useState, useMemo, useRef } from 'react'
import PropTypes from 'prop-types'
import { Formik, Form, Field } from 'formik'
import compose from '@shopify/react-compose'
import { inject } from 'mobx-react'
import { Trans } from 'react-i18next'
import { fieldToTextField, fieldToPanelField } from '@/core/helpers/form'
import { makeStyles } from '@material-ui/core/styles'
import useMediaQuery from '@material-ui/core/useMediaQuery'
import Dialog from '@material-ui/core/Dialog'
import DialogTitle from '@material-ui/core/DialogTitle'
import DialogContent from '@material-ui/core/DialogContent'
import DialogActions from '@material-ui/core/DialogActions'
import Grid from '@material-ui/core/Grid'
import { TextField, MenuItem, Typography, Input, InputAdornment } from '@material-ui/core'
import Alert from '@material-ui/lab/Alert'
import { grey } from '@material-ui/core/colors'
import Button from '@/components/Button'
import Avatar from '@/components/Avatar'
import { Panel, PanelItem, PanelField } from '@/components/Panel'
import Badge from '@/components/Badge'
import { useProject, useTransferProject } from '@/core/api/projects'
import { useProfile } from '@/core/api/users'

const ROLE_PROJECT_OWNER = 'project_owner'

const useStyles = makeStyles((theme) => ({
  readOnlyField: {
    padding: theme.spacing(0.75, 1),
    marginTop: theme.spacing(1),
    marginottom: theme.spacing(0.5),
    background: grey[100],
  },
  avatar: {
    width: 24,
    height: 24,
  },
  tag: {
    ...theme.typography.overline,
    fontWeight: theme.typography.fontWeightMedium,
    display: 'inline-block',
    background: grey[200],
    borderRadius: 16,
    margin: theme.spacing(0, 1),
    padding: theme.spacing(0, 1),
    lineHeight: 2,
  },
  spacedRow: {
    marginTop: theme.spacing(2),
  },
}))

let openFn

const TransferProjectDialog = ({ getMembers, ...props }) => {
  const classes = useStyles()
  const [open, setOpen] = useState(false)
  const confirmFn = useRef(null)
  const projectIdRef = useRef(null)
  const { data: profile } = useProfile()
  const { data: project } = useProject(projectIdRef.current)
  const { mutate: transferProject } = useTransferProject()

  const fullscreen = useMediaQuery((theme) => theme.breakpoints.down('xs'))
  const [eligibleMembers, setEligibleMembers] = useState([])
  const projectOwner = useMemo(() => {
    if (!profile || !project) return null
    return project.projectMemberships.find((pm) => pm.role.slug === ROLE_PROJECT_OWNER)
  }, [profile, project])

  const { name, profilePicture } = projectOwner ? projectOwner.user : {}
  const isProjectOwner = !!(profile && projectOwner && profile.id === projectOwner.user.id)

  const initialValues = {
    membershipId: '',
    name: '',
  }

  const handleClose = useCallback(() => {
    setOpen(false)
    confirmFn.current = null
  }, [])

  const handleSubmit = useCallback(
    async (values, { setSubmitting }) => {
      try {
        await transferProject({ id: project.id, targetMembershipId: values.membershipId })
        typeof confirmFn.current === 'function' && confirmFn.current(project)
      } finally {
        setSubmitting(false)
        handleClose()
      }
    },
    [project, transferProject, handleClose],
  )

  const openModal = useCallback(({ projectId, onConfirm }) => {
    setOpen(true)
    projectIdRef.current = projectId
    confirmFn.current = onConfirm
  }, [])

  const validateTargetMembership = useCallback((value) => {
    let error
    if (!value) {
      error = 'Field is required'
    }
    return error
  }, [])

  const validateProjectName = useCallback(
    (value) => {
      if (!value) {
        return 'Field is required'
      }
      if (value && project && value.toLowerCase() !== project.name.toLowerCase()) {
        return 'Project name does not match'
      }
    },
    [project],
  )

  const loadData = useCallback(async () => {
    const members = await getMembers()
    setEligibleMembers(members.filter((m) => m.id !== projectOwner.membershipId))
  }, [getMembers, projectOwner])

  useEffect(() => {
    open && loadData()
  }, [loadData, open])

  useEffect(() => {
    openFn = openModal
  }, [openModal])

  return (
    <Dialog
      fullWidth
      maxWidth="sm"
      fullScreen={fullscreen}
      open={open}
      onClose={handleClose}
      {...props}
    >
      <Formik initialValues={initialValues} onSubmit={handleSubmit}>
        {({ values, dirty, isValid, isSubmitting }) => (
          <Form>
            <DialogTitle>
              <Trans i18nKey="project.transfer.confirmation.title" />
            </DialogTitle>
            <DialogContent className={classes.content}>
              <Grid container spacing={2}>
                <Grid item xs={12}>
                  <Alert severity="warning">
                    <div>
                      <Trans i18nKey="project.transfer.confirmation.warning" />
                    </div>
                  </Alert>
                </Grid>
                <Grid item xs={12}>
                  <Panel variant="outlined">
                    <PanelItem>
                      <Typography paragraph>
                        <Trans i18nKey="project.transferDialog.helpText" />
                      </Typography>
                      <Grid container spacing={2}>
                        <Grid item xs={12} sm={6}>
                          <Typography variant="body2">
                            <Trans>Current Owner</Trans>{' '}
                            {isProjectOwner ? (
                              <Badge
                                className={classes.tag}
                                priority="neutral"
                                size="small"
                                caps
                                text="You"
                              />
                            ) : null}
                          </Typography>
                          <Input
                            className={classes.readOnlyField}
                            fullWidth
                            margin="dense"
                            value={name || ''}
                            readOnly
                            disableUnderline
                            startAdornment={
                              <InputAdornment position="start">
                                <Avatar
                                  className={classes.avatar}
                                  name={name}
                                  src={profilePicture}
                                  size="small"
                                />
                              </InputAdornment>
                            }
                          />
                        </Grid>
                        <Grid item xs={12} sm={6}>
                          <Typography variant="body2">
                            <Trans>New Owner</Trans>
                          </Typography>
                          <Field name="membershipId" validate={validateTargetMembership}>
                            {(props) => (
                              <TextField
                                select
                                fullWidth
                                margin="dense"
                                variant="outlined"
                                SelectProps={{ displayEmpty: true }}
                                {...fieldToTextField(props)}
                              >
                                <MenuItem value="">
                                  <em>
                                    <Trans i18nKey="account.members.transferOwnership.selectMember" />
                                  </em>
                                </MenuItem>
                                {eligibleMembers.map((member) => (
                                  <MenuItem key={`member-${member.id}`} value={member.id}>
                                    {member.user.name}
                                  </MenuItem>
                                ))}
                              </TextField>
                            )}
                          </Field>
                        </Grid>
                      </Grid>
                    </PanelItem>
                    <Field name="name" validate={validateProjectName}>
                      {(props) => (
                        <PanelField
                          inline={false}
                          label={
                            <Trans
                              i18nKey="project.transferDialog.projectName"
                              values={{ name: project ? project.name : '' }}
                            />
                          }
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
                  </Panel>
                </Grid>
              </Grid>
            </DialogContent>
            <DialogActions>
              <Button color="primary" disabled={isSubmitting} onClick={handleClose}>
                Cancel
              </Button>
              <Button
                variant="contained"
                type="submit"
                color="primary"
                busy={isSubmitting}
                disabled={!isValid || !dirty}
              >
                Confirm
              </Button>
            </DialogActions>
          </Form>
        )}
      </Formik>
    </Dialog>
  )
}

TransferProjectDialog.propTypes = {
  getMembers: PropTypes.func.isRequired,
}

const mapStateToProps = (stores) => ({
  getMembers: stores.memberStore.list,
})

export function open({ projectId, onConfirm }) {
  openFn({ projectId, onConfirm })
}

export default compose(inject(mapStateToProps))(TransferProjectDialog)
