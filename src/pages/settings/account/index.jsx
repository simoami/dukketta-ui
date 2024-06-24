import React, { lazy, Suspense } from 'react'
import { makeStyles } from '@material-ui/core/styles'
import { Route } from 'react-router-dom'
import Content from '@/components/Content'
import Loader from '@/components/Loader'

const useStyles = makeStyles((theme) => ({
  root: {
    height: '100%',
    zIndex: 1,
    overflow: 'hidden',
    display: 'flex',
    alignItems: 'stretch',
    boxSizing: 'border-box',
  },
  content: {
    paddingTop: 25,
    paddingBottom: 25,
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

const Profile = lazy(() => import(/* webpackChunkName: "account-profile" */ '@/pages/Profile'))

const Password = lazy(() =>
  import(/* webpackChunkName: "account-password" */ '@/pages/ProfilePassword'),
)

const Account = ({ match }) => {
  const classes = useStyles()

  return (
    <div className={classes.root}>
      <Content>
        <div className={classes.content}>
          <Suspense fallback={<Loader content="Loading component" active backdrop />}>
            <Route exact path={`${match.path}`} component={Profile} />
            <Route path={`${match.path}/password`} component={Password} />
          </Suspense>
        </div>
      </Content>
    </div>
  )
}

export default Account
