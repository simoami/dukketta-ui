import React, { useEffect, useState, useCallback } from 'react'
import PropTypes from 'prop-types'
import { Route } from 'react-router-dom'
import { makeStyles } from '@material-ui/core/styles'
import { compose } from 'recompose'
import { inject, Observer } from 'mobx-react'
import Content from 'components/Content'
import ErrorBoundary from 'components/ErrorBoundary'
import ReportWrapper from '../../Reports/components/ReportWrapper'
import ReportOverviewList from '../../Reports/components/ReportOverview/ReportOverviewList'

const useStyles = makeStyles((theme) => ({
  content: theme.mixins.gutters({
    paddingTop: 10,
    paddingBottom: 25,
  }),
  overviewHeader: {
    marginTop: 15,
  },
  toolbar: {
    background: 'white',
    boxShadow: '0 1px 0 rgba(0,0,0,0.04)',
    minHeight: theme.mixins.toolbar.minHeight,
    paddingLeft: theme.spacing(2),
    paddingRight: theme.spacing(2),
  },
}))

const Overview = ({ match, project, getProjectById }) => {
  const classes = useStyles()
  const [error, setError] = useState(null)

  const {
    params: { projectId },
  } = match

  const loadData = useCallback(
    async (id) => {
      try {
        await getProjectById(id)
      } catch (err) {
        setError(err)
      }
    },
    [getProjectById]
  )

  useEffect(() => {
    loadData(projectId)
  }, [loadData, projectId])

  return (
    <Observer>
      {() => (
        <Content>
          <ErrorBoundary error={error}>
            <div className={classes.content}>
              <Route
                exact
                path={`${match.path}`}
                render={() => (
                  <div className={classes.overviewHeader}>
                    {/* <ReportOverviewHeader /> */}
                    <ReportOverviewList parentUrl={match.url} />
                  </div>
                )}
              />
              <Route path={`${match.path}/report/:reportType`} component={ReportWrapper} />
            </div>
          </ErrorBoundary>
        </Content>
      )}
    </Observer>
  )
}

Overview.propTypes = {
  project: PropTypes.object,
  getProjectById: PropTypes.func.isRequired,
}

const mapStateToProps = (stores) => ({
  getProjectById: stores.projectStore.getById,
  project: stores.projectStore.item,
})

export default compose(inject(mapStateToProps))(Overview)
