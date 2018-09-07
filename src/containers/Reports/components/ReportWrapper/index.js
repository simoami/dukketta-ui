import React                  from 'react';
import PropTypes              from 'prop-types';
import { withStyles }         from '@material-ui/core/styles';
import {inject, observer}     from 'mobx-react';
import {Link}                 from 'react-router-dom';
import Card                   from '@material-ui/core/Card';
import CardContent            from '@material-ui/core/CardContent';
import Toolbar                from '@material-ui/core/Toolbar';
import IconButton             from '@material-ui/core/IconButton';
import PrintIcon              from '@material-ui/icons/Print';
import Button                 from '@material-ui/core/Button';
import ExportIcon             from 'components/SvgIcons/Export';
import Report                 from 'components/ReportComponents/Report';
import ReportHeader           from 'components/ReportComponents/ReportHeader';
import ReportFooter           from 'components/ReportComponents/ReportFooter';
import Group                  from 'components/ReportComponents/Group';
import SectionRow             from 'components/ReportComponents/SectionRow';
import DataRow                from 'components/ReportComponents/DataRow';
import GroupTotalRow          from 'components/ReportComponents/GroupTotalRow';

const styles = theme => ({
  actionbar: {
    marginBottom: theme.spacing.unit
  },
  toolbar: {
    minHeight: theme.mixins.toolbar.minHeight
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

  reportNames = {
    cf: 'Statement of Cash Flows',
    pl: 'Profit & Loss',
    bs: 'Balance Sheet'
  };

  render() {
    const { classes, match: { params: { projectId, reportType } }, project } = this.props;

    const reportName = this.reportNames[reportType];

    // const { projectId, reportType } = match.params;
    const data = [100, 120, 130, 140, 150, 160];
    const startPeriod = '2019-01-01';
    const currency = 'usd';
    return (
      <div>
        <Toolbar disableGutters className={classes.actionbar}>
          <Button variant="outlined" component={Link} to={`/reports/project/${projectId}`}>Back</Button>
          <div style={{flex: 1}}/>
          {/*<Button variant="contained" color="secondary">Configure</Button>*/}
        </Toolbar>
        <Card className={classes.reportView}>
          <Toolbar className={classes.toolbar}>
            <div style={{flex: 1}}></div>
            <IconButton
              aria-label="Export"
            >
              <ExportIcon/>
            </IconButton>
            <IconButton
              aria-label="Print"
            >
              <PrintIcon/>
            </IconButton>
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
