import React, { useEffect, useCallback } from 'react'
import PropTypes from 'prop-types'
import { inject, Observer } from 'mobx-react'
import { makeStyles } from '@material-ui/core/styles'
import List from '@material-ui/core/List'
import ListItem from '@material-ui/core/ListItem'
import ListItemText from '@material-ui/core/ListItemText'
import ListItemAvatar from '@material-ui/core/ListItemAvatar'
import Avatar from '@material-ui/core/Avatar'
import Paper from '@material-ui/core/Paper'
import Typography from '@material-ui/core/Typography'
import BusinessIcon from '@material-ui/icons/Business'
import { Redirect } from 'react-router-dom'
import { ListItemSecondaryAction, IconButton, Tooltip } from '@material-ui/core'
import ExitToAppIcon from '@material-ui/icons/ExitToApp'
import Logo from 'components/Logo'
import Button from 'components/Button'
import { Trans } from 'react-i18next'
import { openConfirmDialog } from 'components/ConfirmationDialog'

const useStyles = makeStyles(theme => ({
  frame: {
    marginTop: '5rem',
    maxWidth: 396,
    width: '100%',
    margin: '0 auto',
  },
  header: {
    backgroundColor: '#2d3f52',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    height: '4rem',
  },
  title: {
    padding: '0 2rem 1rem',
  },
  content: {
    padding: '2rem 0 1rem',
  },
  list: {
    position: 'relative',
    overflow: 'auto',
    maxHeight: 300,
  },
  secondary: {
    paddingRight: theme.spacing(3),
  },
  destructiveAction: {
    // backgroundColor: theme.palette.error.main,
    color: theme.palette.error.main,
  },
}))

const AccountSelection = ({ profile, getProfile, viewStore, joinMembership, deleteMembership }) => {
  const classes = useStyles()
  const memberships = profile ? profile.memberships : []

  const handleOrgClick = useCallback(membership => async () => {
    if (!membership.accepted) await joinMembership(membership.id)
    window.location.href = membership.organization.baseUrl
  }, [joinMembership])

  const handleLeaveOrganization = useCallback(
    membership => async e => {
      e.preventDefault()
      openConfirmDialog({
        title: 'Leave Organization?',
        message: 'Are you sure you want to leave? Once you leave an Organization, you will no longer have access to its projects. You can only rejoin by invitation from an administrator',
        destructive: true,
        onConfirm: async () => {
          await deleteMembership(membership)
          await getProfile()
        },
      })
    },
    [deleteMembership, getProfile],
  )

  useEffect(() => {
    viewStore.hideLoadingMask()
  }, [viewStore])

  // useEffect(() => {
  //   if (profile && memberships.length === 1) {
  //     const { accepted, organization: { baseUrl } } = memberships[0]
  //     if (accepted) {
  //       window.location.href = baseUrl
  //     }
  //   }
  // }, [memberships, profile])

  if (!profile) return null

  if (memberships.length === 0) {
    return <Redirect to="/onboarding" />
  }

  // if (memberships.length === 1) {
  //   return null
  // }

  return (
    <Observer>
      {() => (
        <Paper className={classes.frame} elevation={10}>
          <header className={classes.header}>
            <Logo dark />
          </header>
          <div className={classes.content}>
            <Typography variant="h6" className={classes.title}>
              <Trans i18nKey="organizationSelection.title" />
            </Typography>
            <List className={classes.list}>
              {memberships.map((m, idx) => m.accepted
                ? (
                  <a
                    href={m.organization.baseUrl}
                    key={`organization-${m.organization.id}`}
                  >
                    <ListItem button>
                      <ListItemAvatar>
                        <Avatar>
                          <BusinessIcon />
                        </Avatar>
                      </ListItemAvatar>
                      <ListItemText
                        classes={{
                          primary: classes.typography,
                        }}
                        primary={
                          <Typography variant="subtitle1">
                            {m.organization.name}
                          </Typography>
                        }
                      />
                      <ListItemSecondaryAction className={classes.secondary}>
                        <Tooltip title={<Trans>Leave Organization</Trans>}>
                          <IconButton aria-label="leave organization" className={classes.destructiveAction} onClick={handleLeaveOrganization(m)}>
                            <ExitToAppIcon />
                          </IconButton>
                        </Tooltip>
                      </ListItemSecondaryAction>
                    </ListItem>
                  </a>
                )
                : (
                  <ListItem key={`organization-${m.organization.subdomain}-${idx}`}>
                    <ListItemAvatar>
                      <Avatar>
                        <BusinessIcon />
                      </Avatar>
                    </ListItemAvatar>
                    <ListItemText
                      classes={{
                        primary: classes.typography,
                      }}
                      primary={
                        <Typography variant="subtitle1">
                          {m.organization.name}
                        </Typography>
                      }
                    />
                    <ListItemSecondaryAction className={classes.secondary}>
                      <Button onClick={handleOrgClick(m)} variant="contained" color="secondary">Join</Button>
                    </ListItemSecondaryAction>
                  </ListItem>
                ),
              )}
            </List>
          </div>
        </Paper>
      )}
    </Observer>
  )
}

AccountSelection.propTypes = {
  viewStore: PropTypes.object.isRequired,
  profile: PropTypes.object,
  getProfile: PropTypes.func.isRequired,
  joinMembership: PropTypes.func.isRequired,
  deleteMembership: PropTypes.func.isRequired,
}

const mapStateToProps = stores => ({
  viewStore: stores.viewStore,
  profile: stores.userStore.profile,
  getProfile: stores.userStore.getProfile,
  joinMembership: stores.memberStore.joinMembership,
  deleteMembership: stores.memberStore.destroy,
})

export default inject(mapStateToProps)(AccountSelection)
