import React, { useState, useCallback, useEffect } from 'react'
import PropTypes from 'prop-types'
import { compose } from 'recompose'
import { parseDate } from 'core/helpers/common'
import { makeStyles, withStyles } from '@material-ui/core/styles'
import { inject, Observer } from 'mobx-react'
import ReportTypeButton from 'components/ReportTypeButton'
// Components
import Grid from '@material-ui/core/Grid'
import Divider from '@material-ui/core/Divider'
import Toolbar from '@material-ui/core/Toolbar'
import Card from '@material-ui/core/Card'
import PeriodButton from 'components/PeriodButton'
import ErrorBoundary from 'components/ErrorBoundary'
import ReportConfigurePopover from 'components/ReportComponents/ReportConfigurePopover'
import { useRouteMatch } from 'react-router'
import PLReport from './PLReport'
import CFReport from './CFReport'
import BSReport from './BSReport'

function TabContainer({ classes, children }) {
  return <div className={classes.content}>{children}</div>
}

TabContainer.propTypes = {
  children: PropTypes.node.isRequired,
}

const styles = theme => ({
  root: theme.mixins.gutters({
    paddingTop: theme.spacing(2),
    paddingBottom: theme.spacing(2),
    // backgroundColor: theme.palette.common.white
    // maxWidth: 700,
  }),
  content: {
    padding: theme.spacing(0, 3, 3, 3),
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
  },
  toolbar: {
    padding: theme.spacing(0, 1),
    marginBottom: theme.spacing(1),
    borderBottom: `1px solid ${theme.standards.colors.gray[200]}`,
  },
  toolbarIcon: {
    border: 0,
    '&:not(:last-child)': {
      marginRight: theme.spacing(1),
    },
  },
  reportToggle: {
    border: 0,
    '&:not(:last-child)': {
      marginRight: theme.spacing(1),
    },
  },
  reportView: {
    // maxWidth: 768,
    margin: 'auto',
  },
})
const useStyles = makeStyles(styles)

const WrappedTabContainer = withStyles(styles)(TabContainer)

const FlowOutput = ({ flow, getFlowById, history }) => {
  const classes = useStyles()
  const { params: { flowId, reportType } } = useRouteMatch()
  const [period, setPeriod] = useState('yearly')

  const project = flow && flow.group && flow.group.entity && flow.group.entity.project
  const currency = project && project.currency
  const startPeriod =
    (project && project.startPeriod && parseDate(project.startPeriod)) ||
    new Date()
  if (flow && flow.startOffset !== 0) {
    startPeriod.setMonth(startPeriod.getMonth() + flow.startOffset)
  }
  const fiscalStartMonth = (project && project.fiscalStartMonth) || 1
  const startYear = startPeriod.getFullYear()
  const reportTypes = [
    { id: 'pl', name: 'Profit & Loss' },
    { id: 'cf', name: 'Cash Flow' },
    { id: 'bs', name: 'Balance Sheet' },
  ]

  const loadData = useCallback(async id => {
    try {
      await getFlowById(id)
    } catch (err) {
      console.error(err)
      // setError(err)
    }
  }, [getFlowById])

  const handleChangeReport = useCallback(type => {
    history.push(`/flows/${flowId}/report/${type}`)
  }, [history, flowId])

  useEffect(() => {
    loadData(flowId)
  }, [flowId, loadData])

  return (
    <Observer>
      {() => (
        <>
          <div className={classes.root}>
            <Grid container>
              <Grid item xs>
                <Card className={classes.reportView}>
                  <Toolbar disableGutters className={classes.toolbar}>
                    <ReportTypeButton
                      className={classes.toolbarIcon}
                      onChange={handleChangeReport}
                      value={reportType}
                      values={reportTypes}
                    />
                    <div style={{ flex: 1 }} />
                    <PeriodButton
                      className={classes.toolbarIcon}
                      onChange={setPeriod}
                      value={period}
                      years={10}
                      startYear={startYear}
                    />
                    <ReportConfigurePopover
                      icon
                      anchorOrigin={{
                        vertical: 'bottom',
                        horizontal: 'right',
                      }}
                      transformOrigin={{
                        vertical: 'top',
                        horizontal: 'right',
                      }}
                      noHideRows
                    />
                  </Toolbar>

                  <ErrorBoundary>
                    {reportType === 'pl' ? (
                      <WrappedTabContainer>
                        <PLReport
                          flowId={flowId}
                          startPeriod={startPeriod}
                          fiscalStartMonth={fiscalStartMonth}
                          currency={currency}
                          period={period}
                        />
                      </WrappedTabContainer>
                    ) : null}
                    {reportType === 'cf' ? (
                      <WrappedTabContainer>
                        <CFReport
                          flowId={flowId}
                          startPeriod={startPeriod}
                          fiscalStartMonth={fiscalStartMonth}
                          currency={currency}
                          period={period}
                        />
                      </WrappedTabContainer>
                    ) : null}
                    {reportType === 'bs' ? (
                      <WrappedTabContainer>
                        <BSReport
                          flowId={flowId}
                          startPeriod={startPeriod}
                          fiscalStartMonth={fiscalStartMonth}
                          currency={currency}
                          period={period}
                        />
                      </WrappedTabContainer>
                    ) : null}
                  </ErrorBoundary>
                </Card>
              </Grid>
            </Grid>
          </div>
          <Divider />
        </>
      )}
    </Observer>
  )
}

FlowOutput.propTypes = {
  flow: PropTypes.object,
  getFlowById: PropTypes.func.isRequired,
}

const mapStateToProps = stores => ({
  flow: stores.flowStore.item,
  getFlowById: stores.flowStore.getById,
})

export default compose(inject(mapStateToProps))(FlowOutput)
