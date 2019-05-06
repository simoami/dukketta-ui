import React                  from 'react';
import PropTypes              from 'prop-types';
import { withStyles }         from '@material-ui/core/styles';

// Components
import { FormattedMessage }   from 'react-intl';
import ExpansionPanel         from '@material-ui/core/ExpansionPanel';
import ExpansionPanelSummary  from '@material-ui/core/ExpansionPanelSummary';
import ExpansionPanelDetails  from '@material-ui/core/ExpansionPanelDetails';
import Typography             from '@material-ui/core/Typography';
import Grid                   from '@material-ui/core/Grid';
import TextField              from '@material-ui/core/TextField';
import Chip                   from '@material-ui/core/Chip';
import CheckCircleIcon        from '@material-ui/icons/CheckCircle';
import FlowLabel              from 'components/FlowLabel';
import TreeView               from 'components/TreeView';

const styles = theme => ({
  root: {
    flexGrow: 1
  },
  heading: {
    fontSize: theme.typography.pxToRem(15),
    fontWeight: theme.typography.fontWeightRegular
  },
  option: {
    border: '2px solid transparent'
  },
  selected: {
    borderColor: '#34495E'
  },
  expansionExpanded: {
    minHeight: 0
  },
  expansionDetails: {
    display: 'block',
    paddingTop: 0,
    paddingBottom: theme.spacing.unit * 2
  },
  checkIcon: {
    //color: theme.palette.success.dark,
    position: 'absolute',
    background: 'white',
    marginTop: -74,
    right: -10,
    borderRadius: '50%',
    width: 20,
    height: 20
    // marginLeft: -theme.spacing.unit / 2,
    // marginRight: theme.spacing.unit / 2,
    // marginTop: -theme.spacing.unit / 4
  },
  instructions: {
    marginTop: theme.spacing.unit,
    marginBottom: theme.spacing.unit
  },
  treeView: {
    overflow: 'auto',
    paddingRight: theme.spacing.unit * 2,
    minHeight: 100,
    maxHeight: 200
  },
  helper: {
    borderLeft: `2px solid ${theme.palette.divider}`,
    paddingLeft: theme.spacing.unit * 2,
    paddingTop: theme.spacing.unit,
    paddingBottom: theme.spacing.unit
  },
  searchField: {
    marginBottom: theme.spacing.unit / 2,
    paddingRight: theme.spacing.unit * 2,
    boxSizing: 'border-box'
  },
  flowCTA: {
    paddingTop: theme.spacing.unit * 2,
    '& .cta': {
      marginRight: theme.spacing.unit
    }
  }
});

const localeMapping = {
  'retained-earnings': 'retainedEarnings'
};

class FlowTemplate extends React.Component {

  state = {
    search: ''
  };

  selectedClassName = (name) => {
    const { option, selected } = this.props.classes;
    return this.props.template === name ? `${option} ${selected}` : option;
  };

  toLocaleKey(prefix, key) {
    return `${prefix}${localeMapping[key] || key}`;
  }

  onFilter = ({ target }) => {
    this.setState({ search: target.value });
  };

  render() {
    const { classes, template, selected, filterTree, onChange, onCustomFlowSelect } = this.props;
    const tree = filterTree(this.state.search);

    return (
      <div className={classes.root}>
        <Typography variant="body2" className={classes.instructions}>Select a setting:</Typography>
        <ExpansionPanel className={this.selectedClassName('predefined')} expanded={template === 'predefined'} onChange={onChange('predefined')}>
          { template === 'predefined' && <CheckCircleIcon className={classes.checkIcon}/> }
          <ExpansionPanelSummary classes={{expanded: classes.expansionExpanded }}>
            <Typography variant="subtitle1"><FormattedMessage id="flows.addFlow.predefinedFlow.label" /></Typography>
          </ExpansionPanelSummary>
          <ExpansionPanelDetails classes={{ root: classes.expansionDetails }}>

            <Grid container spacing={0}>

              <Grid item xs={7}>
                <TextField placeholder="Search flows" fullWidth className={classes.searchField} onChange={this.onFilter}/>
                <div className={classes.treeView}>
                  <TreeView
                    tree={tree}
                    selected={selected}
                    onSelect={this.props.onPredefinedFlowSelect}
                    getIcon={this.props.getPredefinedFlowIcon}
                    getTitle={this.props.getPredefinedFlowTitle}
                  />
                </div>
              </Grid>
              <Grid item xs={5} className={classes.helper}>
                <div>
                  <Typography variant="body2">
                    { selected ? null : <FormattedMessage id="flows.addFlow.predefinedFlow.description" /> }
                  </Typography>
                  {selected &&
                <Grid container spacing={8}>
                  <Grid item xs={12}>
                    <Typography variant="overline"><FormattedMessage id="common.labels.name" /></Typography>
                    <Typography variant="body2">
                      <FlowLabel type={selected.model.type}>{selected.model.title}</FlowLabel>
                    </Typography>
                  </Grid>
                  <Grid item xs={12}>
                    <Typography variant="overline"><FormattedMessage id="flows.common.cashFlow.label" /></Typography>
                    <Typography variant="body2">
                      {<FormattedMessage id={`flows.common.cashFlow.${selected.model.cashFlow}`} /> || '–'}
                    </Typography>
                  </Grid>
                  <Grid item xs={12}>
                    <Typography variant="overline"><FormattedMessage id="flows.common.profitLoss.label" /></Typography>
                    <Typography variant="body2">
                      {<FormattedMessage id={`flows.common.profitLoss.${selected.model.profitLoss}`} /> || '–'}
                    </Typography>
                  </Grid>
                  <Grid item xs={12}>
                    <Typography variant="overline"><FormattedMessage id="flows.common.balanceSheet.label" /></Typography>
                    <Typography variant="body2">
                      {<FormattedMessage id={this.toLocaleKey('flows.common.balanceSheet.', selected.model.balanceSheet)} /> || '–'}
                    </Typography>
                  </Grid>
                </Grid>
                  }
                </div>
              </Grid>
            </Grid>

          </ExpansionPanelDetails>
        </ExpansionPanel>
        <ExpansionPanel className={this.selectedClassName('custom')} expanded={template === 'custom'} onChange={onChange('custom')}>
          { template === 'custom' && <CheckCircleIcon className={classes.checkIcon}/> }
          <ExpansionPanelSummary classes={{expanded: classes.expansionExpanded }}>
            <Typography variant="subtitle1"><FormattedMessage id="flows.addFlow.customFlow.label" /></Typography>
          </ExpansionPanelSummary>
          <ExpansionPanelDetails classes={{ root: classes.expansionDetails }}>
            <Typography variant="body2">
              <FormattedMessage id="flows.addFlow.customFlow.description" />
            </Typography>
            <div className={classes.flowCTA}>
              <Chip className="cta" label={<FormattedMessage id="flows.common.type.inflow"/>} icon={<FlowLabel noLabel noTooltip type="inflow"/>} variant="outlined" onClick={onCustomFlowSelect('inflow')} />
              <Chip className="cta" label={<FormattedMessage id="flows.common.type.outflow"/>} icon={<FlowLabel noLabel noTooltip type="outflow"/>} variant="outlined" onClick={onCustomFlowSelect('outflow')} />
              <Chip className="cta" label={<FormattedMessage id="flows.common.type.capitalizedAsset"/>} icon={<FlowLabel noLabel noTooltip type="outflow"/>} variant="outlined" onClick={onCustomFlowSelect('capitalized')} />
              <Chip className="cta" label={<FormattedMessage id="flows.common.type.loan"/>} icon={<FlowLabel noLabel noTooltip type="loan"/>} variant="outlined" onClick={onCustomFlowSelect('loan')} />
            </div>
          </ExpansionPanelDetails>
        </ExpansionPanel>
      </div>
    );
  }
}

FlowTemplate.propTypes = {
  classes: PropTypes.object.isRequired,
  template: PropTypes.string,
  tree: PropTypes.object,
  selected: PropTypes.object,
  onChange: PropTypes.func.isRequired,
  onPredefinedFlowSelect: PropTypes.func.isRequired,
  getPredefinedFlowIcon: PropTypes.func,
  getPredefinedFlowTitle: PropTypes.func,
  filterTree: PropTypes.func,
  onCustomFlowSelect: PropTypes.func
};

export default withStyles(styles)(FlowTemplate);
