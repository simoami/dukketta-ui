import React, { useCallback, useEffect, useState } from 'react'
import PropTypes from 'prop-types'
import { Formik, Form, Field } from 'formik'
import compose from '@shopify/react-compose'
import { inject } from 'mobx-react'
import { Trans } from 'react-i18next'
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
import { TransferOwnershipSchema } from '@/core/helpers/validations'
import { fieldToTextField } from '@/core/helpers/form'
import { useProfile } from '@/core/api/users'

const ROLE_ACCOUNT_OWNER = 'account_owner'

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

const TransferOwnershipDialog = ({
  open,
  getMembers,
  transferOwnership,
  onClose: handleClose,
  ...props
}) => {
  const classes = useStyles()
  const fullscreen = useMediaQuery((theme) => theme.breakpoints.down('xs'))
  const [eligibleMembers, setEligibleMembers] = useState([])
  const [accountOwner, setAccountOwner] = useState(null)
  const { data: profile } = useProfile()

  const { name, profilePicture } = accountOwner ? accountOwner.user : {}
  const orgName = profile && profile.currentMembership.organization.name
  const isAccountOwner = !!(profile && accountOwner && profile.id === accountOwner.user.id)
  const initialValues = {
    membershipId: '',
    password: '',
  }
  const handleSubmit = useCallback(
    async (values, { setSubmitting }) => {
      try {
        const sourceMembershipId = accountOwner.id
        await transferOwnership(sourceMembershipId, values.membershipId, values.password)
        await getMembers()
        // await getProfile()
        setSubmitting(false)
      } finally {
        setSubmitting(false)
        handleClose()
      }
    },
    [accountOwner, getMembers, handleClose, transferOwnership],
  )

  const loadData = useCallback(async () => {
    const members = await getMembers()
    setEligibleMembers(
      members.filter((m) => {
        if (m.role.slug === ROLE_ACCOUNT_OWNER) {
          setAccountOwner(m)
          return false
        }
        return m.accepted
      }),
    )
  }, [getMembers])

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
        validationSchema={TransferOwnershipSchema()}
        onSubmit={handleSubmit}
      >
        {({ values, dirty, isValid, isSubmitting }) => (
          <Form>
            <DialogTitle>Transfer Ownership</DialogTitle>
            <DialogContent className={classes.content}>
              <Grid container spacing={2}>
                <Grid item xs={12}>
                  <Alert severity="warning" icon={false}>
                    <div>
                      <Trans>
                        You are going to transfer ownership of <strong>{orgName}</strong> to another
                        user, and you will be given Administrator access. Owners and admins have
                        similar privileges but the owner&apos;s access cannot be modified by any
                        other user.
                      </Trans>
                    </div>
                  </Alert>
                </Grid>
                <Grid item xs={12} container spacing={2} className={classes.spacedRow}>
                  <Grid item xs={12} sm={6}>
                    <Typography variant="body2">
                      <Trans>Current Owner</Trans>{' '}
                      {isAccountOwner && <span className={classes.tag}>You</span>}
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
                          <Avatar className={classes.avatar} name={name} src={profilePicture} />
                        </InputAdornment>
                      }
                    />
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <Typography variant="body2">
                      <Trans>New Owner</Trans>
                    </Typography>
                    <Field name="membershipId">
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
                <Grid item xs={12} className={classes.spacedRow}>
                  <Typography variant="body2">
                    <Trans>Your Dukketta Password</Trans>
                  </Typography>
                  <Field name="password">
                    {(props) => (
                      <TextField
                        type="password"
                        fullWidth
                        margin="dense"
                        variant="outlined"
                        placeholder="Enter your password here"
                        {...fieldToTextField(props)}
                      />
                    )}
                  </Field>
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

TransferOwnershipDialog.propTypes = {
  getMembers: PropTypes.func.isRequired,
  transferOwnership: PropTypes.func.isRequired,
}

const mapStateToProps = (stores) => ({
  getMembers: stores.memberStore.list,
  transferOwnership: stores.memberStore.transferOwnership,
})

export default compose(inject(mapStateToProps))(TransferOwnershipDialog)
