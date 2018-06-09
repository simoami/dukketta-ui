import React                  from 'react';
import PropTypes              from 'prop-types';
import { inject, observer }   from 'mobx-react';
import { withStyles }         from '@material-ui/core/styles';
import { copy }               from 'core/helpers/common';

// Components
import { FormattedMessage }   from 'react-intl';
import Dialog                 from '@material-ui/core/Dialog'
import DialogContent          from '@material-ui/core/DialogContent';
import DialogActions          from '@material-ui/core/DialogActions';
import DialogTitle            from '@material-ui/core/DialogTitle';
import Button                 from '@material-ui/core/Button';
import Divider                from '@material-ui/core/Divider';
import CircularProgress       from '@material-ui/core/CircularProgress';
import Tooltip                from '@material-ui/core/Tooltip';
import Stepper                from '@material-ui/core/Stepper';
import Step                   from '@material-ui/core/Step';
import StepLabel              from '@material-ui/core/StepLabel';
import InfoOutlineIcon        from '@material-ui/icons/InfoOutline';
import FlowTemplate           from './components/FlowTemplate';
import FlowSettings           from './components/FlowSettings';
import FlowSummary            from './components/FlowSummary';
import InflowIcon             from 'components/SvgIcons/Inflow';
import OutflowIcon            from 'components/SvgIcons/Outflow';

const styles = theme => ({
  buttonProgress: {
    position: 'absolute',
    top: '50%',
    left: '50%',
    marginTop: -12,
    marginLeft: -12
  },
  stepper: {
    backgroundColor: theme.standards.colors.gray[200],
    paddingTop: theme.spacing.unit * 2,
    paddingBottom: theme.spacing.unit * 2
  },
  inflow: {
    color: theme.standards.colors.natural.darkGreen,
    marginRight: theme.spacing.unit / 2
  },
  outflow: {
    color: theme.standards.colors.natural.lightRed,
    marginRight: theme.spacing.unit / 2
  },
  infoTip: {
    color: theme.palette.text.secondary,
    marginLeft: theme.spacing.unit / 2,
    width: 12,
    height: 12
  },
  toolTip: {
    maxWidth: 300
  }
});

const mapStateToProps = stores => ({
  assemblyStore: stores.assemblyStore,
  flowStore: stores.flowStore,
  flowPresetStore: stores.flowPresetStore,
  creating: stores.flowStore.creating
});

@inject(mapStateToProps)
@observer
class FlowModal extends React.Component {

  initialState = {
    name: 'Untitled',
    description: '',
    assemblyId: '',
    selectedPreset: null,
    cashFlow: 'operating',
    profitLoss: 'indirect',
    balanceSheet: 'retained-earnings',
    type: 'inflow',
    unitPrice: 0,
    assetUsefulLife: 0,
    template: null,
    activeStep: 0
  };

  state = this.initialState;

  componentWillReceiveProps(props) {
    if (!this.props.open && props.open) {
      this.setState(this.initialState);
      this.setState({ assemblyId: props.assemblyId || this.getFirstAssembly() });
      this.props.flowPresetStore.getAll();
    }
  }

  onChange = name => ({ target }) => {
    const state = {
      [name]: target.value
    };
    if (['cashFlow', 'profitLoss', 'balanceSheet'].includes(name)) {
      state.assetUsefulLife = 0;
    }
    this.setState(state);
  };

  onTemplateChange = panel => (event, expanded) => {
    if (!expanded) {
      return;
    }
    this.setState({
      template: expanded ? panel : false,
      selectedPreset: null
    });
  };

  onPredefinedFlowSelect = (node) => {
    this.setState({ selectedPreset: node });
  };

  getFirstAssembly = () => {
    const items = this.props.assemblyStore.items;
    return items.length ? items[0].id : '';
  };

  getSteps() {
    return ['selectSetting', 'configure', 'review'];
  }

  onNext = () => {
    const { activeStep, template, selectedPreset } = this.state;
    const newState = {
      activeStep: activeStep + 1
    };
    if (activeStep === 0) {

      if (template === 'predefined') {
        // apply selected predefined setting to flow
        Object.assign(newState, copy(selectedPreset.model, ['cashFlow', 'profitLoss', 'balanceSheet']));
        newState.name = selectedPreset.model.title;
        newState.type = selectedPreset.model.type;
      }
    }
    this.setState(newState);
  };

  onBack = () => {
    const { activeStep } = this.state;
    this.setState({
      activeStep: activeStep - 1
    });
  };


  onConfirm = () => {
    const data = copy(this.state, ['id', 'assemblyId', 'name', 'description', 'type', 'cashFlow', 'profitLoss', 'balanceSheet', 'unitPrice', 'assetUsefulLife']);
    this.props.onConfirm(data);
    this.onClose();
  };

  onClose = () => {
    this.props.onClose();
  };

  isValidStep = () => {
    const { activeStep, template, selectedPreset, assemblyId, name, cashFlow, profitLoss, balanceSheet, type } = this.state;

    switch (activeStep) {
      case 0:
        return template === 'custom' || (template === 'predefined' && !!selectedPreset);
      case 1:
        return !!(assemblyId && name && cashFlow && profitLoss && balanceSheet && type);
      default:
        return true;
    }
  };

  getSelectedAssemblyName = () => {
    const id = this.state.assemblyId;
    const assembly = this.props.assemblyStore.items.find(a => a.id === id);
    return assembly ? assembly.name : '';
  };

  getPredefinedFlowIcon = (node, isLeaf) => {
    const {inflow, outflow} = this.props.classes;
    if (!isLeaf) return null;
    return node.model.type === 'outflow' ? <OutflowIcon className={outflow}/> : <InflowIcon className={inflow}/>;
  };

  getPredefinedFlowTitle = (node, isLeaf) => {
    const {infoTip, toolTip} = this.props.classes;
    if (!isLeaf) return node.model.title;
    return !node.model.description ?
      node.model.title :
      (<React.Fragment>{node.model.title} <Tooltip classes={{popper: toolTip}} id={`tooltip-${node.model.id}`} placement="top" title={node.model.description}><InfoOutlineIcon className={infoTip}/></Tooltip></React.Fragment>);
  };

  filterTree = (keyword) => {
    return this.props.flowPresetStore.filterTree(n => !!n.model.type && n.model.title.toLowerCase().includes(keyword.toLowerCase()));
  };

  render() {

    /* eslint-disable no-unused-vars */
    const {
      classes,
      open,
      creating,
      assemblyStore,
      onClose,
      onConfirm,
      flowStore,
      flowPresetStore,
      ...props
    } = this.props;

    const steps = this.getSteps();
    const { activeStep, template, selectedPreset } = this.state;

    const assemblies = assemblyStore.items.toJS();

    return (
      <Dialog
        open={Boolean(open)}
        modal="true"
        aria-labelledby="add-flow-dialog"
        onClose={this.onClose}
        {...props}
      >
        <DialogTitle>Add Flow</DialogTitle>
        <Stepper activeStep={activeStep} className={classes.stepper}>
          {steps.map((key) => (
              <Step key={key}>
                <StepLabel><FormattedMessage id={`flows.addFlow.steps.${key}`} /></StepLabel>
              </Step>
          ))}
        </Stepper>
        <Divider/>
        <DialogContent>
          {activeStep === 0 &&
          <FlowTemplate
            data={this.state}
            template={template}
            selected={selectedPreset}
            onChange={this.onTemplateChange}
            onPredefinedFlowSelect={this.onPredefinedFlowSelect}
            getPredefinedFlowIcon={this.getPredefinedFlowIcon}
            getPredefinedFlowTitle={this.getPredefinedFlowTitle}
            filterTree={this.filterTree}
          />
          }
          {activeStep === 1 &&
          <FlowSettings
            data={this.state}
            assemblies={assemblies}
            onChange={this.onChange}
          />
          }
          {activeStep === 2 &&
          <FlowSummary
            data={this.state}
            assembly={this.getSelectedAssemblyName()}
          />
          }
        </DialogContent>
        <DialogActions>
          <Button color="primary" onClick={this.onClose}>
            <FormattedMessage id="common.actions.cancel" />
          </Button>
          <Button color="primary" disabled={activeStep === 0} onClick={this.onBack}>
            <FormattedMessage id="common.actions.back" />
          </Button>
          { activeStep < steps.length - 1 &&
          <Button color="primary" variant="raised" onClick={this.onNext} disabled={!this.isValidStep()}>
            <FormattedMessage id="common.actions.next" />
          </Button>
          }
          {activeStep === steps.length - 1 &&
          <Button color="primary" variant="raised" onClick={this.onConfirm}>
            {!creating ? <FormattedMessage id="common.actions.create" /> : <CircularProgress color="inherit" size={24} className={classes.buttonProgress}/>}
          </Button>
          }
        </DialogActions>
      </Dialog>
    );
  }
}

FlowModal.propTypes = {
  assemblyId: PropTypes.string,
  open: PropTypes.bool,
  onClose: PropTypes.func.isRequired,
  onConfirm: PropTypes.func.isRequired
};

export default withStyles(styles)(FlowModal);
