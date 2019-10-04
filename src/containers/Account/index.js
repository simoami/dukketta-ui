import React from 'react'
import { inject } from 'mobx-react'
import { withStyles } from '@material-ui/core/styles'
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

const styles = theme => ({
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
})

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

@inject('viewStore')
class Account extends React.Component {
  componentDidMount () {
    this.props.viewStore.hideLoadingMask()
  }

  render () {
    const { classes, match } = this.props

    // FIXME: Remove this after checking with Simo.
    // <Header position="absolute" className={classes.appBar} />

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
                    onClick={this.onClick}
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
                    onClick={this.onClick}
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
                    to="/admin/users"
                    onClick={this.onClick}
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
                    to="/admin/settings"
                    onClick={this.onClick}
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
          </div>
        </Content>
      </div>
    )
  }
}

export default withStyles(styles)(Account)
