import React, { useEffect } from 'react'
import { inject } from 'mobx-react'
import { compose } from 'recompose'
import { makeStyles } from '@material-ui/styles'
import { NavLink, Route } from 'react-router-dom'
import Loadable from 'react-loadable'
import { FormattedMessage } from 'react-intl'
// Components
import List from '@material-ui/core/List'
import ListItem from '@material-ui/core/ListItem'
import ListItemText from '@material-ui/core/ListItemText'
import ComponentLoader from 'components/ComponentLoader'
import Header from 'containers/Header'
import DrawerSection from 'components/Drawer/DrawerSection'
import Content from 'components/Content'

const useStyles = makeStyles(theme => ({
  root: {
    height: '100%',
    zIndex: 1,
    overflow: 'hidden',
    position: 'relative',
    display: 'flex',
    alignItems: 'stretch',
    boxSizing: 'border-box',
  },
  content: theme.mixins.gutters({
    paddingTop: 25,
    paddingBottom: 25,
  }),
  appBar: {
    zIndex: theme.zIndex.drawer + 1,
  },
  listItem: {
    fontWeight: theme.typography.fontWeightRegular,
    textTransform: 'uppercase',
    '&.active': {
      background: theme.palette.primary.main,
      color: theme.palette.common.white,
    },
  },
}))

const AdapterNavLink = React.forwardRef((props, ref) => (
  <NavLink innerRef={ref} {...props} />
))
AdapterNavLink.displayName = 'AdapterNavLink'

const Profile = Loadable({
  loader: () =>
    import(
      /* webpackChunkName: "account-profile" */ 'containers/Account/Components/Profile'
    ),
  loading: ComponentLoader,
})

const Password = Loadable({
  loader: () =>
    import(
      /* webpackChunkName: "account-password" */ 'containers/Account/Components/Password'
    ),
  loading: ComponentLoader,
})

const Users = Loadable({
  loader: () =>
    import(
      /* webpackChunkName: "account-users" */ 'containers/Account/Components/Users'
    ),
  loading: ComponentLoader,
})

const Account = ({ match, viewStore }) => {
  const classes = useStyles()

  useEffect(() => {
    viewStore.hideLoadingMask()
  }, [])

  return (
    <div className={classes.root}>
      <Header
        position="absolute"
        className={classes.appBar}
        sidebar={
          <>
            <DrawerSection
              title={<FormattedMessage id="navigation.profile.title" />}
            >
              <List disablePadding>
                <ListItem
                  button
                  dense
                  className={classes.listItem}
                  component={AdapterNavLink}
                  exact
                  to="/account"
                >
                  <ListItemText
                    disableTypography
                    primary={
                      <FormattedMessage id="navigation.general.title" />
                    }
                  />
                </ListItem>
                <ListItem
                  button
                  dense
                  className={classes.listItem}
                  component={AdapterNavLink}
                  to="/account/password"
                >
                  <ListItemText
                    disableTypography
                    primary={
                      <FormattedMessage id="navigation.password.title" />
                    }
                  />
                </ListItem>
              </List>
            </DrawerSection>
            <DrawerSection
              title={<FormattedMessage id="navigation.account.title" />}
            >
              <List disablePadding>
                <ListItem
                  button
                  dense
                  className={classes.listItem}
                  component={AdapterNavLink}
                  exact
                  to="/account/users"
                >
                  <ListItemText
                    disableTypography
                    primary={
                      <FormattedMessage id="navigation.users.title" />
                    }
                  />
                </ListItem>

                <ListItem
                  button
                  dense
                  className={classes.listItem}
                  component={AdapterNavLink}
                  to="/account/settings"
                >
                  <ListItemText
                    disableTypography
                    primary={
                      <FormattedMessage id="navigation.settings.title" />
                    }
                  />
                </ListItem>
              </List>
            </DrawerSection>
          </>
        }
      />

      <Content>
        <div className={classes.content}>
          <Route exact path={`${match.path}`} component={Profile} />
          <Route path={`${match.path}/password`} component={Password} />
          <Route path={`${match.path}/users`} component={Users} />
        </div>
      </Content>
    </div>
  )
}

const mapStateToProps = stores => ({
  viewStore: stores.viewStore,
})

export default compose(
  inject(mapStateToProps),
)(Account)
