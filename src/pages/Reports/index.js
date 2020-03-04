import React from 'react'
import { withStyles } from '@material-ui/core/styles'
import { Route } from 'react-router-dom'
// Components
import ReportOverview from './components/ReportOverview'
import ReportList from './components/ReportList'

const styles = () => ({
  root: {
    height: '100%',
    zIndex: 1,
    overflow: 'hidden',
    display: 'flex',
    alignItems: 'stretch',
    boxSizing: 'border-box',
  },
})

const Reports = ({ classes, match }) => {
  return (
    <div className={classes.root}>
      <Route exact path={`${match.path}`} component={ReportList} />
      <Route path={`${match.path}/project/:projectId`} component={ReportOverview} />
    </div>
  )
}

export default withStyles(styles)(Reports)
