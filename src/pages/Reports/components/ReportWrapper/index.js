import React, { useEffect, useState, useCallback } from 'react'
import PropTypes from 'prop-types'
import { compose } from 'recompose'
import { makeStyles } from '@material-ui/core/styles'
import { inject, Observer } from 'mobx-react'
import cn from 'classnames'
import { Link } from 'react-router-dom'
import { parseDate } from 'core/helpers/common'
import Card from '@material-ui/core/Card'
import CardContent from '@material-ui/core/CardContent'
import Toolbar from '@material-ui/core/Toolbar'
import Button from '@material-ui/core/Button'
import IconButton from '@material-ui/core/IconButton'
// import Chip                   from '@material-ui/core/Chip';
// import ExpandMoreIcon         from '@material-ui/icons/ExpandMore';
import FullscreenIcon from '@material-ui/icons/Fullscreen'
import FullscreenExitIcon from '@material-ui/icons/FullscreenExit'
import NavigateBeforeIcon from '@material-ui/icons/NavigateBefore'
import PeriodButton from 'components/PeriodButton'
import ExportButton from 'components/ExportButton'
import ReportScopeButton from 'components/ReportScopeButton'
import ReportTypeButton from 'components/ReportTypeButton'
import ErrorBoundary from 'components/ErrorBoundary'
import ReportConfigurePopover from 'components/ReportComponents/ReportConfigurePopover'
import PLProjectReport from '../reports/PLProjectReport'
import CFProjectReport from '../reports/CFProjectReport'
import BSProjectReport from '../reports/BSProjectReport'

const useStyles = makeStyles(theme => ({
  toolbar: {
    padding: theme.spacing(0, 1),
    borderBottom: `1px solid ${theme.standards.colors.gray[200]}`,
  },
  toolbarIcon: {
    border: 0,
    '&:not(:last-child)': {
      marginRight: theme.spacing(1),
    },
  },
  reportView: {
    // maxWidth: 768,
    minHeight: 250,
    margin: 'auto',
  },
  reportBody: {
    paddingTop: 0,
    '&:last-child': {
      paddingBottom: theme.spacing(2),
    },
    position: 'relative',
    boxSizing: 'border-box',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    '& $fullscreenButton': {
      display: 'none',
    },
    '&:hover $fullscreenButton': {
      display: 'block',
    },
  },
  fullscreen: {
    position: 'absolute',
    overflowY: 'auto',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    background: theme.palette.common.white,
    zIndex: theme.zIndex.modal + 10,
  },
  fullscreenButton: {
    position: 'absolute',
    top: theme.spacing(1),
    right: theme.spacing(1),
    zIndex: theme.zIndex.drawer + 11,
  },
  separator: {
    userSelect: 'none',
    display: 'inline-block',
    width: 1,
    height: 16,
    lineHeight: '16px',
    marginLeft: theme.spacing(1),
    marginRight: theme.spacing(1),
    backgroundColor: theme.palette.grey[300],
  },
}))

const reportTypes = {
  pl: 'profitLoss',
  cf: 'cashFlow',
  bs: 'balanceSheet',
}

const ReportWrapper = ({ match, history, project, entities, getEntities, getSignedUrlForDownload }) => {
  const classes = useStyles()

  const [period, setPeriod] = useState('yearly')
  const [reportScope, setReportScope] = useState(null)
  const [fullscreen, setFullscreen] = useState(false)

  const {
    params: { projectId, reportType },
  } = match

  useEffect(() => {
    getEntities(projectId)
  }, [getEntities, projectId])

  const handleToggleFullScreen = useCallback(() => {
    setFullscreen(!fullscreen)
  }, [fullscreen])

  const handleSetReportType = useCallback(type => {
    history.push(`/reports/project/${projectId}/report/${type}`)
  }, [history, projectId])

  const currency = project ? project.currency : 'usd'
  const startPeriod =
    (project && project.startPeriod && parseDate(project.startPeriod)) ||
    new Date()
  const fiscalStartMonth = (project && project.fiscalStartMonth) || 1
  const startYear = startPeriod.getFullYear()
  const reportNames = [
    { id: 'pl', name: 'Profit & Loss' },
    { id: 'cf', name: 'Cash Flow' },
    { id: 'bs', name: 'Balance Sheet' },
  ]
  const handleDownload = useCallback(async format => {
    const url = await getSignedUrlForDownload({
      id: projectId,
      reportType: reportTypes[reportType],
      modelType: 'project',
      format,
      period,
      scope: reportScope,
    })
    window.location = url
  }, [projectId, getSignedUrlForDownload, period, reportScope, reportType])

  return (
    <Observer>
      {() => (
        <div>
          <Card className={classes.reportView}>
            <Toolbar disableGutters className={classes.toolbar}>
              <Button
                size="small"
                component={Link}
                to={`/reports/project/${projectId}`}
              >
                <NavigateBeforeIcon />
                Back
              </Button>
              <span className={classes.separator} />
              <ReportTypeButton
                className={classes.toolbarIcon}
                onChange={handleSetReportType}
                value={reportType}
                values={reportNames}
              />
              <ReportScopeButton
                className={classes.toolbarIcon}
                onChange={setReportScope}
                value={reportScope}
                values={entities}
              />
              <div style={{ flex: 1 }} />
              <PeriodButton
                className={classes.toolbarIcon}
                onChange={setPeriod}
                value={period}
                years={10}
                startYear={startYear}
              />
              <ExportButton
                className={classes.toolbarIcon}
                onDownload={handleDownload}
              />
              {/* <Chip label="Export" variant="outlined" className={classes.toolbarIcon} deleteIcon={<ExpandMoreIcon />} onClick={() => {}} onDelete={() => {}} /> */}
              {/* <Chip label="Print" variant="outlined" className={classes.toolbarIcon} onClick={()=> {}} /> */}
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
              />
            </Toolbar>
            <CardContent
              className={cn(classes.reportBody, {
                [classes.fullscreen]: fullscreen,
              })}
            >
              <IconButton
                className={classes.fullscreenButton}
                onClick={handleToggleFullScreen}
              >
                {fullscreen ? <FullscreenExitIcon /> : <FullscreenIcon />}
              </IconButton>
              <ErrorBoundary>
                {reportType === 'pl' && (
                  <PLProjectReport
                    projectId={projectId}
                    startPeriod={startPeriod}
                    fiscalStartMonth={fiscalStartMonth}
                    currency={currency}
                    period={period}
                    scope={reportScope}
                  />
                )}
                {reportType === 'cf' && (
                  <CFProjectReport
                    projectId={projectId}
                    startPeriod={startPeriod}
                    fiscalStartMonth={fiscalStartMonth}
                    currency={currency}
                    period={period}
                    scope={reportScope}
                  />
                )}
                {reportType === 'bs' && (
                  <BSProjectReport
                    projectId={projectId}
                    startPeriod={startPeriod}
                    fiscalStartMonth={fiscalStartMonth}
                    currency={currency}
                    period={period}
                    scope={reportScope}
                  />
                )}
              </ErrorBoundary>
            </CardContent>
          </Card>
        </div>
      )}
    </Observer>
  )
}

ReportWrapper.propTypes = {
  match: PropTypes.object,
  project: PropTypes.object,
}

const mapStateToProps = stores => ({
  project: stores.projectStore.item,
  getEntities: stores.entityStore.getAllByProjectId,
  entities: stores.entityStore.items,
  getSignedUrlForDownload: stores.reportStore.getSignedUrlForDownload,
})

inject(mapStateToProps)

export default compose(inject(mapStateToProps))(ReportWrapper)
