import React, { useState, useEffect, useCallback, useMemo } from 'react'
import PropTypes from 'prop-types'
import cn from 'classnames'
import { inject, Observer } from 'mobx-react'
import { compose } from 'recompose'
import { makeStyles, withStyles } from '@material-ui/core/styles'
import Typography from '@material-ui/core/Typography'
import { Trans } from 'react-i18next'
import Button from '@material-ui/core/Button'
import Toolbar from '@material-ui/core/Toolbar'
import LinearProgress from '@material-ui/core/LinearProgress'
import Tabs from '@material-ui/core/Tabs'
import Tab from '@material-ui/core/Tab'
import { Alert, AlertTitle } from '@material-ui/lab'
import PersonAddIcon from '@material-ui/icons/PersonAdd'
import ErrorBoundary from 'components/ErrorBoundary'
import Loader from 'components/Loader'
import SettingsPageHeader from 'pages/settings/components/settingsPageHeader'
import { Panel } from 'components/Panel'
import MemberList from './components/MemberList'
import InviteMemberDialog from './components/InviteMemberDialog'

const StyledTab = withStyles((theme) => ({
  root: {
    textTransform: 'none',
    minWidth: 72,
    minHeight: 50,
    fontWeight: theme.typography.fontWeightRegular,
  },
  selected: {},
}))((props) => <Tab disableRipple {...props} />)

const StyledTabs = withStyles({
  root: {
    minHeight: 0,
    borderRadius: 2,
  },
})(Tabs)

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
  tabBadge: {
    display: 'inline-block',
    background: theme.standards.colors.gray[200],
    color: theme.palette.common.black,
    marginLeft: theme.spacing(1),
    width: 16,
    lineHeight: 1.5,
    borderRadius: 16,
    boxSizing: 'border-box',
    minWidth: 20,
    textAlign: 'center',
    fontSize: theme.typography.overline.fontSize,
    fontWeight: theme.typography.fontWeightMedium,
    marginRight: theme.spacing(0.5),
  },
}))

function partition(array, isValid) {
  return array.reduce(
    ([pass, fail], elem) => {
      return isValid(elem) ? [[...pass, elem], fail] : [pass, [...fail, elem]]
    },
    [[], []],
  )
}

// const crumbItem = { id: 'api-keys', path: '/settings/organization/members', title: 'Members' }

const Members = ({ profile, members, getMembers, viewStore }) => {
  const classes = useStyles()
  const [loading, setLoading] = useState('')
  const [error, setError] = useState(null)
  const [filter, setFilter] = React.useState('active')
  const [inviteMembersShown, setInviteMembersShown] = useState(false)

  const handleShowInviteMembers = useCallback(() => setInviteMembersShown(true), [])
  const handleCloseInviteMembers = useCallback(() => setInviteMembersShown(false), [])
  const handleFilterChange = useCallback((event, newValue) => {
    setFilter(newValue)
  }, [])

  const accountPlan =
    profile && profile.currentMembership ? profile.currentMembership.organization : {}
  const { maxUsers = 0 } = accountPlan
  const filterFn = useCallback((m) => !m.deletedAt, [])
  const [activeMembers, inactiveMembers] = useMemo(
    () => partition(members, filterFn),
    [filterFn, members],
  )
  const filteredMembers = filter === 'inactive' ? inactiveMembers : activeMembers
  const overLimit = activeMembers ? activeMembers.length >= maxUsers : true

  const loadData = useCallback(async () => {
    try {
      setLoading('Loading members')
      await getMembers({ withArchived: true })
    } catch (err) {
      console.error(err)
      setError(err)
    } finally {
      setLoading('')
    }
  }, [getMembers])

  const inviteMembersDialog = (
    <InviteMemberDialog open={inviteMembersShown} onClose={handleCloseInviteMembers} />
  )

  useEffect(() => {
    loadData()
  }, [loadData, viewStore])

  return (
    <Observer>
      {() => (
        <div className={cn(classes.content)}>
          <Loader content={loading} active={!!loading} backdrop />
          <ErrorBoundary error={error}>
            <SettingsPageHeader title={<Trans i18nKey="account.members.title" />} />
            {overLimit && (
              <Alert variant="standard" severity="info">
                <AlertTitle>User Limit</AlertTitle>
                <Typography variant="inherit">
                  You have reached your user limit. If you need extra users please consider
                  upgrading
                </Typography>
                <Typography variant="inherit">
                  <strong>Note:</strong> You can always send unlimited invitations, however
                  recipients won&apos;t be able to join if the user limit is met
                </Typography>
              </Alert>
            )}
            <Toolbar disableGutters className={classes.toolbar2}>
              <div className={classes.meterBar}>
                <Typography variant="subtitle1">Plan Users:</Typography>
                <MeterBar
                  className={classes.bar}
                  variant="determinate"
                  color="secondary"
                  value={(activeMembers.length / maxUsers) * 100}
                />
                <Typography variant="body2">
                  {activeMembers.length} of {maxUsers} used
                </Typography>
              </div>

              <span style={{ flex: 1 }} />
              <Button
                color="primary"
                variant="contained"
                startIcon={<PersonAddIcon />}
                disabled={overLimit}
                onClick={handleShowInviteMembers}
              >
                Invite Members
              </Button>
            </Toolbar>
            <Panel variant="outlined">
              <div className={classes.heading}>
                <Typography variant="subtitle1">
                  {filter === 'active' ? 'Active Members' : 'Inactive Members'}
                </Typography>
                <span style={{ flex: 1 }} />
                <StyledTabs
                  value={filter}
                  indicatorColor="secondary"
                  textColor="primary"
                  onChange={handleFilterChange}
                  aria-label="disabled tabs example"
                >
                  <StyledTab
                    label={
                      <span>
                        Active
                        {activeMembers.length ? (
                          <span className={classes.tabBadge}>{activeMembers.length}</span>
                        ) : null}
                      </span>
                    }
                    value="active"
                  />
                  <StyledTab
                    label={
                      <span>
                        Inactive
                        {inactiveMembers.length ? (
                          <span className={classes.tabBadge}>{inactiveMembers.length}</span>
                        ) : null}
                      </span>
                    }
                    value="inactive"
                  />
                </StyledTabs>
              </div>
              <MemberList members={filteredMembers} />
            </Panel>
          </ErrorBoundary>
          {inviteMembersDialog}
        </div>
      )}
    </Observer>
  )
}

Members.propTypes = {
  profile: PropTypes.object,
  members: PropTypes.arrayOf(PropTypes.object),
  getMembers: PropTypes.func.isRequired,
}

const mapStateToProps = (stores) => ({
  profile: stores.userStore.profile,
  members: stores.memberStore.items,
  getMembers: stores.memberStore.list,
  viewStore: stores.viewStore,
})
export default compose(inject(mapStateToProps))(Members)
