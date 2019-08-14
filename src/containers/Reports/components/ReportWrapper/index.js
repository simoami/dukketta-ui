import React from 'react';
import PropTypes from 'prop-types';
import { withStyles } from '@material-ui/core/styles';
import { inject, observer } from 'mobx-react';
import classNames from 'classnames';
import { Link } from 'react-router-dom';
import { parseDate } from 'core/helpers/common';
import Card from '@material-ui/core/Card';
import CardContent from '@material-ui/core/CardContent';
import Toolbar from '@material-ui/core/Toolbar';
import Button from '@material-ui/core/Button';
import IconButton from '@material-ui/core/IconButton';
// import Chip                   from '@material-ui/core/Chip';
// import ExpandMoreIcon         from '@material-ui/icons/ExpandMore';
import FullscreenIcon from '@material-ui/icons/Fullscreen';
import FullscreenExitIcon from '@material-ui/icons/FullscreenExit';
import NavigateBeforeIcon from '@material-ui/icons/NavigateBefore';
import PeriodButton from 'components/PeriodButton';
import ReportScopeButton from 'components/ReportScopeButton';
import PLProjectReport from '../reports/PLProjectReport';
import CFProjectReport from '../reports/CFProjectReport';
import BSProjectReport from '../reports/BSProjectReport';
import ErrorBoundary from 'components/ErrorBoundary';

const styles = theme => ({
  toolbar: {
    padding: theme.spacing(0, 1),
    borderBottom: `1px solid ${theme.standards.colors.gray[200]}`
  },
  toolbarIcon: {
    border: 0,
    '&:not(:last-child)': {
      marginRight: theme.spacing(1)
    }
  },
  reportView: {
    maxWidth: 768,
    minHeight: 250,
    margin: 'auto'
  },
  reportBody: {
    paddingTop: 0,
    '&:last-child': {
      paddingBottom: 0
    },
    position: 'relative',
    boxSizing: 'border-box',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    '& $fullscreenButton': {
      display: 'none'
    },
    '&:hover $fullscreenButton': {
      display: 'block'
    }
  },
  fullscreen: {
    position: 'absolute',
    overflowY: 'auto',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    background: theme.palette.common.white,
    zIndex: theme.zIndex.drawer + 10
  },
  fullscreenButton: {
    position: 'absolute',
    top: theme.spacing(1),
    right: theme.spacing(1),
    zIndex: theme.zIndex.drawer + 11
  },
  separator: {
    userSelect: 'none',
    display: 'inline-block',
    width: 1,
    height: 16,
    lineHeight: '16px',
    marginLeft: theme.spacing(1),
    marginRight: theme.spacing(1),
    backgroundColor: theme.palette.grey[300]
  }
});

const mapStateToProps = stores => ({
  project: stores.projectStore.item,
  getEntities: stores.entityStore.getAllByProjectId,
  entities: stores.entityStore.items
});

@inject(mapStateToProps)
@observer
class ReportWrapper extends React.Component {
  state = {
    period: 'yearly',
    reportScope: null,
    fullscreen: false
  };

  componentDidMount() {
    const {
      match: {
        params: { projectId }
      },
      getEntities
    } = this.props;
    getEntities(projectId);
  }

  onSetPeriod = period => {
    this.setState({ period });
  };

  onSetReportScope = reportScope => {
    this.setState({ reportScope });
  };

  onToggleFullScreen = () => {
    this.setState({ fullscreen: !this.state.fullscreen });
  };

  render() {
    const {
      classes,
      match: {
        params: { projectId, reportType }
      },
      project,
      entities
    } = this.props;
    const { period, fullscreen, reportScope } = this.state;

    const currency = project && project.currency;
    const startPeriod =
      (project && project.startPeriod && parseDate(project.startPeriod)) ||
      new Date();
    const fiscalStartMonth = (project && project.fiscalStartMonth) || 1;
    const startYear = startPeriod.getFullYear();

    return (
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

            <ReportScopeButton
              className={classes.toolbarIcon}
              onSet={this.onSetReportScope}
              value={reportScope}
              values={entities}
            />

            <div style={{ flex: 1 }} />

            <PeriodButton
              className={classes.toolbarIcon}
              onSet={this.onSetPeriod}
              value={period}
              years={10}
              startYear={startYear}
            />
            {/*<Chip label="Export" variant="outlined" className={classes.toolbarIcon} deleteIcon={<ExpandMoreIcon />} onClick={() => {}} onDelete={() => {}} />*/}
            {/*<Chip label="Print" variant="outlined" className={classes.toolbarIcon} onClick={()=> {}} />*/}
          </Toolbar>
          <CardContent
            className={classNames(classes.reportBody, {
              [classes.fullscreen]: fullscreen
            })}
          >
            <IconButton
              className={classes.fullscreenButton}
              onClick={this.onToggleFullScreen}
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
    );
  }
}

ReportWrapper.propTypes = {
  classes: PropTypes.object.isRequired,
  match: PropTypes.object,
  project: PropTypes.object
};

export default withStyles(styles)(ReportWrapper);
