import React                  from 'react';
import PropTypes              from 'prop-types';
import { withStyles }         from '@material-ui/core/styles';
import {inject, observer}     from 'mobx-react';
import {Link}                 from 'react-router-dom';
import Card                   from '@material-ui/core/Card';
import CardContent            from '@material-ui/core/CardContent';
import Toolbar                from '@material-ui/core/Toolbar';
import Button                 from '@material-ui/core/Button';
import Chip                   from '@material-ui/core/Chip';
import ExpandMoreIcon         from '@material-ui/icons/ExpandMore';
import NavigateBeforeIcon     from '@material-ui/icons/NavigateBefore';
import Report                 from 'components/ReportComponents/Report';
import ReportHeader           from 'components/ReportComponents/ReportHeader';
import ReportFooter           from 'components/ReportComponents/ReportFooter';
import Group                  from 'components/ReportComponents/Group';
import SectionRow             from 'components/ReportComponents/SectionRow';
import DataRow                from 'components/ReportComponents/DataRow';
import GroupTotalRow          from 'components/ReportComponents/GroupTotalRow';
import PeriodButton           from 'components/PeriodButton';

const styles = theme => ({
  toolbar: {
    padding: `0 ${theme.spacing.unit}px`,
    marginBottom: theme.spacing.unit,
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
    margin: 'auto'
  }
});

const mapStateToProps = stores => ({
  project: stores.projectStore.item
});

@inject(mapStateToProps) @observer
class ReportWrapper extends React.Component {

  state = {
    period: 'yearly'
  };

  reportNames = {
    cf: 'Statement of Cash Flows',
    pl: 'Profit & Loss',
    bs: 'Balance Sheet'
  };

  onSetPeriod = period => {
    this.setState({ period });
  };

  render() {
    const { classes, match: { params: { projectId, reportType } }, project } = this.props;
    const { period } = this.state;

    const reportName = this.reportNames[reportType];

    // const { projectId, reportType } = match.params;
    const data = [100, 120, 130, 140, 150, 160];
    const startPeriod = project && project.startPeriod || '';
    const startYear = startPeriod ? parseInt(startPeriod.split('-')[0], 10) : 0;
    const currency = 'usd';
    return (
      <div>
        <Card className={classes.reportView}>

          <Toolbar disableGutters className={classes.toolbar}>
            <Button size="small" component={Link} to={`/reports/project/${projectId}`}><NavigateBeforeIcon />Back</Button>
            <div style={{flex: 1}}/>
            <PeriodButton className={classes.toolbarIcon} onSet={this.onSetPeriod} value={period} years={10} startYear={startYear} />
            <Chip label="Export" variant="outlined" className={classes.toolbarIcon} deleteIcon={<ExpandMoreIcon />} onClick={() => {}} onDelete={() => {}} />
            <Chip label="Print" variant="outlined" className={classes.toolbarIcon} onClick={()=> {}} />
          </Toolbar>

          <CardContent>
            <ReportHeader
              title={project && project.name}
              subtitle={reportName}
              meta={'2019 — 2024'}
            />
            <Report columns={data.length} startPeriod={startPeriod}>
              <Group>
                <SectionRow title="Operating / Indirect">
                  <DataRow title="SG&A" data={data}/>
                </SectionRow>
                <GroupTotalRow title="Total Cash" data={data} currency={currency}/>
              </Group>
            </Report>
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
