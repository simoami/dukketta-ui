import React, { Component } from 'react'
import PropTypes from 'prop-types'
import { Link, Route } from 'react-router-dom'
import { withStyles } from '@material-ui/core/styles'
import { inject, observer } from 'mobx-react'
import Toolbar from '@material-ui/core/Toolbar'
import Grid from '@material-ui/core/Grid'
import ReportIcon from '@material-ui/icons/Equalizer'
import Content from 'components/Content'
import Breadcrumb, { BreadcrumbItem } from 'components/Breadcrumb'
import BusinessIcon from '@material-ui/icons/Business'
import ReportWrapper from '../ReportWrapper'
import ReportOverviewHeader from './ReportOverviewHeader'
import ReportOverviewList from './ReportOverviewList'
import { Typography } from '@material-ui/core'

const styles = theme => ({
  content: theme.mixins.gutters({
    paddingTop: 10,
    paddingBottom: 25
  }),
  overviewHeader: {
    marginTop: 15
  },
  toolbar: {
    background: 'white',
    boxShadow: '0 1px 0 rgba(0,0,0,0.04)',
    minHeight: theme.mixins.toolbar.minHeight,
    paddingLeft: theme.spacing(2),
    paddingRight: theme.spacing(2)
  }
})

const mapStateToProps = stores => ({
  viewStore: stores.viewStore,
  getProjectById: stores.projectStore.getById,
  project: stores.projectStore.item
})

@inject(mapStateToProps)
@observer
class ReportOverview extends Component {
  componentDidMount() {
    const id = this.props.match.params.projectId
    this.loadData(id)
  }

  componentDidUpdate(prevProps) {
    const id = this.props.match.params.projectId
    if (id !== prevProps.match.params.projectId) {
      this.loadData(id)
    }
  }

  loadData = id => {
    this.props.getProjectById(id)
  }

  render() {
    const { classes, match, project } = this.props
    const { projectId } = match.params

    return (
      <Content
        topToolbar={
          <Toolbar
            className={classes.toolbar}
            component={Grid}
            container
            justify="space-between"
          >
            {/* import Breadcrumbs from '@material-ui/core/Breadcrumbs'; */}
            <Breadcrumb style={{ flex: 1 }}>
              <BreadcrumbItem
                icon={<ReportIcon />}
                label="Reports"
                component={Link}
                to="/reports"
              />
              <BreadcrumbItem
                icon={<BusinessIcon />}
                label={project ? project.name : ''}
                active
              />
            </Breadcrumb>
          </Toolbar>
        }
      >
        <div className={classes.content}>
          <Route
            exact
            path={`${match.path}`}
            render={() => (
              <div className={classes.overviewHeader}>
                <ReportOverviewHeader />
                <ReportOverviewList
                  parentUrl={match.url}
                  projectId={projectId}
                />
              </div>
            )}
          />
          <Route
            path={`${match.path}/report/:reportType`}
            component={ReportWrapper}
          />
        </div>
      </Content>
    )
  }
}

ReportOverview.propTypes = {
  classes: PropTypes.object.isRequired
}

export default withStyles(styles)(ReportOverview)
