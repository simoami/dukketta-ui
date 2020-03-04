import React from 'react'
import { inject } from 'mobx-react'
import { compose } from 'recompose'
import { makeStyles } from '@material-ui/core/styles'
import { NavLink, Route } from 'react-router-dom'
import Loadable from 'react-loadable'
// Components
import ComponentLoader from 'components/ComponentLoader'
import Content from 'components/Content'

const useStyles = makeStyles(theme => ({
  root: {
    height: '100%',
    zIndex: 1,
    overflow: 'hidden',
    display: 'flex',
    alignItems: 'stretch',
    boxSizing: 'border-box',
  },
  content: theme.mixins.gutters({
    paddingTop: 25,
    paddingBottom: 25,
  }),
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
      /* webpackChunkName: "account-profile" */ 'pages/Profile'
    ),
  loading: ComponentLoader,
})

const Password = Loadable({
  loader: () =>
    import(
      /* webpackChunkName: "account-password" */ 'pages/ProfilePassword'
    ),
  loading: ComponentLoader,
})

const Account = ({ match, viewStore }) => {
  const classes = useStyles()

  return (
    <div className={classes.root}>
      <Content>
        <div className={classes.content}>
          <Route exact path={`${match.path}`} component={Profile} />
          <Route path={`${match.path}/password`} component={Password} />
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
