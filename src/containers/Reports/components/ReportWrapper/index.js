import React                  from 'react';
import PropTypes              from 'prop-types';
import { withStyles }         from '@material-ui/core/styles';
import {inject, observer}     from 'mobx-react';
import classNames             from 'classnames';
import {Link}                 from 'react-router-dom';
import Card                   from '@material-ui/core/Card';
import CardContent            from '@material-ui/core/CardContent';
import Toolbar                from '@material-ui/core/Toolbar';
import Button                 from '@material-ui/core/Button';
import IconButton             from '@material-ui/core/IconButton';
// import Chip                   from '@material-ui/core/Chip';
// import ExpandMoreIcon         from '@material-ui/icons/ExpandMore';
import FullscreenIcon         from '@material-ui/icons/Fullscreen';
import FullscreenExitIcon     from '@material-ui/icons/FullscreenExit';
import NavigateBeforeIcon     from '@material-ui/icons/NavigateBefore';
import ReportHeader           from 'components/ReportComponents/ReportHeader';
import ReportFooter           from 'components/ReportComponents/ReportFooter';
import PeriodButton           from 'components/PeriodButton';
import PLProjectReport        from '../reports/PLProjectReport';
import CFProjectReport        from '../reports/CFProjectReport';
import BSProjectReport        from '../reports/BSProjectReport';
import ErrorBoundary          from 'components/ErrorBoundary';

const styles = theme => ({
  toolbar: {
    padding: `0 ${theme.spacing.unit}px`,
    borderBottom: `1px solid ${theme.standards.colors.gray[200]}`
  },
  toolbarIcon: {
    border: 0,
    '&:not(:last-child)': {
      marginRight: theme.spacing.unit
    }
  },
  reportView: {
    maxWidth: 768,
    minHeight: 250,
    margin: 'auto'
  },
  reportBody: {
    paddingTop: theme.spacing.unit * 3,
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
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    background: theme.palette.common.white,
    zIndex: theme.zIndex.drawer + 10
  },
  fullscreenButton: {
    position: 'absolute',
    top: theme.spacing.unit,
    right: theme.spacing.unit
  }
});

const mapStateToProps = stores => ({
  project: stores.projectStore.item
});

@inject(mapStateToProps) @observer
class ReportWrapper extends React.Component {

  state = {
    period: 'yearly',
    fullscreen: false
  };

  reportNames = {
    cf: 'Statement of Cash Flows',
    pl: 'Profit & Loss',
    bs: 'Balance Sheet'
  };

  onSetPeriod = period => {
    this.setState({ period });
  };

  onToggleFullScreen = () => {

    this.setState({ fullscreen: !this.state.fullscreen });
  };

  render() {
    const { classes, match: { params: { projectId, reportType } }, project } = this.props;
    const { period, fullscreen } = this.state;

    const reportName = this.reportNames[reportType];
    const currency = project && project.currency;
    const startPeriod = project && project.startPeriod || '';
    const startYear = startPeriod ? parseInt(startPeriod.split('-')[0], 10) : 0;

    return (
      <div>
        <Card className={classes.reportView}>

          <Toolbar disableGutters className={classes.toolbar}>
            <Button size="small" component={Link} to={`/reports/project/${projectId}`}><NavigateBeforeIcon />Back</Button>
            <div style={{flex: 1}}/>
            <PeriodButton className={classes.toolbarIcon} onSet={this.onSetPeriod} value={period} years={10} startYear={startYear} />
            {/*<Chip label="Export" variant="outlined" className={classes.toolbarIcon} deleteIcon={<ExpandMoreIcon />} onClick={() => {}} onDelete={() => {}} />*/}
            {/*<Chip label="Print" variant="outlined" className={classes.toolbarIcon} onClick={()=> {}} />*/}
          </Toolbar>
          <CardContent className={classNames(classes.reportBody, { [classes.fullscreen]: fullscreen })}>
            <IconButton className={classes.fullscreenButton} onClick={this.onToggleFullScreen}>
              { fullscreen ? <FullscreenExitIcon/> : <FullscreenIcon/> }
            </IconButton>
            <ReportHeader
              title={project && project.name}
              subtitle={reportName}
              meta={'2019 — 2024'}
            />
            <ErrorBoundary>
              {reportType === 'pl' &&
                <PLProjectReport projectId={projectId} startPeriod={startPeriod} currency={currency} period={period} />
              }
              {reportType === 'cf' &&
                <CFProjectReport projectId={projectId} startPeriod={startPeriod} currency={currency} period={period} />
              }
              {reportType === 'bs' &&
                <BSProjectReport projectId={projectId} startPeriod={startPeriod} currency={currency} period={period} />
              }
            </ErrorBoundary>

            <ReportFooter>{`Generated ${new Date().toLocaleDateString()} ${new Date().toLocaleTimeString()}`}</ReportFooter>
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
