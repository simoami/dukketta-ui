import React, { useState, useEffect } from 'react'
import PropTypes from 'prop-types'
import { makeStyles } from '@material-ui/styles'
import Typography from '@material-ui/core/Typography'
import { inject, Observer } from 'mobx-react'
import { compose } from 'recompose'
import ErrorBoundary from 'components/ErrorBoundary'
import { FormattedMessage } from 'react-intl'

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
}))

const Users = ({ users, getUsers }) => {
  const classes = useStyles()
  const [error, setError] = useState(null)

  useEffect(() => {
    loadData()
  }, [])

  const loadData = async id => {
    try {
      await getUsers(id)
    } catch (err) {
      console.error(err)
      setError(err)
    }
  }

  return (
    <Observer>
      {() => (
        <ErrorBoundary error={error}>
          <Typography variant="h6" className={classes.sectionTitle}>
            <FormattedMessage id="account.users.title" />
          </Typography>
        </ErrorBoundary>
      )}
    </Observer>
  )
}

Users.propTypes = {
  users: PropTypes.arrayOf(PropTypes.object),
  getUsers: PropTypes.func.isRequired,
}

const mapStateToProps = stores => ({
  users: stores.userStore.items,
  getUsers: stores.userStore.list,
})
export default compose(inject(mapStateToProps))(Users)
