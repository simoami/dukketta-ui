import React                  from 'react';
import PropTypes              from 'prop-types';
import { inject, observer }   from 'mobx-react';
import { compose }            from 'recompose';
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
import Stepper                from '@material-ui/core/Stepper';
import Step                   from '@material-ui/core/Step';
import StepLabel              from '@material-ui/core/StepLabel';
import withMobileDialog       from '@material-ui/core/withMobileDialog';
import FlowTemplate           from './components/FlowTemplate';
import FlowSettings           from './components/FlowSettings';
import FlowSummary            from './components/FlowSummary';
import InflowIcon             from 'components/SvgIcons/Inflow';
import OutflowIcon            from 'components/SvgIcons/Outflow';
import HelpIcon               from 'components/HelpIcon';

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

const initialFlow = {
  name: '',
  description: '',
  assemblyId: null,
  cashFlow: 'operating',
  profitLoss: 'indirect',
  profitLossSubcategory: '',
  balanceSheet: 'equity',
  balanceSheetSubcategory: 'retained-earnings',
  type: 'outflow',
  unitPrice: 0,
  initialQuantity: 0,
  assetUsefulLife: 0
};

const initialState = {
  flow: null,
  selectedPreset: null,
  template: null,
  activeStep: 0,
  creating: false
};

const mapStateToProps = stores => ({
  assemblies: stores.assemblyStore.items,
  flowStore: stores.flowStore,
  flowPresetStore: stores.flowPresetStore,
  creating: stores.flowStore.creating
});

@inject(mapStateToProps)
@observer
class FlowModal extends React.Component {

  state = {};
  customPreset = null;

  componentDidUpdate() {

    if (this.props.open && !this.state.open) {
      this.onClose();
    }

    const { flow = {} } = this.state;

    // if no assembly was previously assigned (case where user just added first assembly), then auto-assign first one
    if (!flow.assemblyId && this.props.assemblies.length > 0) {
      const newFlow = {
        ...flow,
        assemblyId: this.getFirstAssembly()
      };
      this.setState({ flow: newFlow });
    }
  }

  static getDerivedStateFromProps(nextProps, prevState) {

    const open = !!(prevState && prevState.open);
    const { flow: prevFlow = {} } = prevState;
    if (prevState.creating && !nextProps.creating) {
      // transfer a change in creating or updating over to open
      return {
        open: false,
        creating: nextProps.creating
      };
    }
    if (nextProps.open != open || nextProps.creating != prevState.creating) {
      // case when open is set to false
      return {
        open: nextProps.open,
        creating: nextProps.creating
      };
    }
    if (!prevFlow.assemblyId && nextProps.assemblies.length > 0) {
      return {
        flow: {
          ...prevFlow,
          assemblyId: nextProps.assemblies[0].id
        }
      };
    }
    return null;
  }

  onEnter = () => {

    const { projectId, entityId, assemblyId, flowPresetStore } = this.props;
    flowPresetStore.getAll();

    const newState = {
      ...initialState,
      flow: {
        ...initialFlow,
        projectId,
        entityId,
        assemblyId: assemblyId || this.getFirstAssembly()
      }
    };
    this.setState(newState);
  };

  onChange = name => ({ target }) => {

    const value = target.value;

    const flowState = {
      ...this.state.flow,
      [name]: value
    };
    // reset fs mapping if any relevant parameters are changed
    if (['type','cashFlow'].includes(name)) {
      flowState.profitLoss = 'none';
      flowState.profitLossSubcategory = '';
      flowState.balanceSheet = 'equity';
      flowState.balanceSheetSubcategory = 'retained-earnings';
    }
    if (['profitLoss'].includes(name)) {
      flowState.profitLossSubcategory = '';
      if (value === 'none') {
        flowState.balanceSheetSubcategory = '';
      } else {
        flowState.balanceSheetSubcategory = 'retained-earnings';
      }
    }
    if (['balanceSheet'].includes(name)) {
      flowState.profitLoss = 'none';
      flowState.profitLossSubcategory = '';
      flowState.balanceSheetSubcategory = '';
    }
    if (['balanceSheetSubcategory'].includes(name)) {
      if (value === 'retained-earnings') {
        if (flowState.profitLoss === 'none') {
          flowState.profitLoss = '';
          flowState.profitLossSubcategory = '';
        }
      } else {
        if (flowState.profitLoss !== 'none') {
          flowState.profitLoss = 'none';
          flowState.profitLossSubcategory = '';
        }
      }
    }
    this.setState({ flow: flowState });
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

  onCustomFlowSelect = type => () => {
    if (type === 'inflow') {

      this.customPreset = {
        name: '',
        description: '',
        cashFlow: 'operating',
        profitLoss: 'direct',
        profitLossSubcategory: '',
        balanceSheet: 'equity',
        balanceSheetSubcategory: 'retained-earnings',
        type: 'inflow'
      };
    } else if (type === 'outflow') {

      this.customPreset = {
        name: '',
        description: '',
        cashFlow: 'operating',
        profitLoss: 'indirect',
        profitLossSubcategory: '',
        balanceSheet: 'equity',
        balanceSheetSubcategory: 'retained-earnings',
        type: 'outflow'
      };
    } else if (type === 'capitalized') {

      this.customPreset = {
        name: '',
        description: '',
        profitLoss: 'indirect',
        profitLossSubcategory: 'depreciation',
        cashFlow: 'investing',
        balanceSheet: 'equity',
        balanceSheetSubcategory: 'retained-earnings',
        type: 'outflow'
      };
    }
    this.onNext();
  };

  getFirstAssembly = () => {
    const items = this.props.assemblies;
    return items.length ? items[0].id : '';
  };

  getSteps() {
    return ['selectSetting', 'configure', 'review'];
  }

  onNext = () => {
    const { activeStep, template, selectedPreset, flow } = this.state;
    const newState = {
      flow,
      activeStep: activeStep + 1
    };
    if (activeStep === 0) {

      if (template === 'predefined') {
        // apply selected predefined setting to flow
        Object.assign(newState.flow, copy(selectedPreset.model, [
          'type',
          'cashFlow',
          'profitLoss',
          'balanceSheet',
          'profitLossSubcategory',
          'balanceSheetSubcategory'
        ]));
        newState.flow.name = selectedPreset.model.title;
        newState.flow.source = 'preset';
      } else {
        Object.assign(newState.flow, this.customPreset);
        newState.flow.source = 'custom';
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

    const { flow } = this.state;
    this.props.onConfirm(flow);
    this.state = {
      initialState,
      open: false,
      flow: {
        ...initialFlow
      }
    };
  };

  onClose = () => {
    this.props.onClose();
  };

  isValidStep = () => {
    const { activeStep, template, selectedPreset, flow: { name, assemblyId, cashFlow, profitLoss, balanceSheet, type } } = this.state;

    switch (activeStep) {
      case 0:
        return template === 'custom' || (template === 'predefined' && !!selectedPreset);
      case 1:
        return !!(assemblyId && name && cashFlow && profitLoss && balanceSheet && type);
      default:
        return true;
    }
  };

  getSelectedAssemblyName = (id) => {
    const assembly = this.props.assemblies.find(a => a.id === id);
    return assembly ? assembly.name : '';
  };

  getPredefinedFlowIcon = (node, isLeaf) => {
    const {inflow, outflow} = this.props.classes;
    if (!isLeaf) return null;
    return node.model.type === 'outflow' ? <OutflowIcon className={outflow}/> : <InflowIcon className={inflow}/>;
  };

  getPredefinedFlowTitle = (node, isLeaf) => {
    if (!isLeaf) return node.model.title;
    return !node.model.description ?
      node.model.title :
      (
        <React.Fragment>
          {node.model.title}
          {node.model.description && <HelpIcon key={`tooltip-${node.model.id}`} text={node.model.description} /> }
        </React.Fragment>
      );
  };

  filterTree = (keyword) => {
    return this.props.flowPresetStore.filterTree(n =>
      !!n.model.type &&
      (
        n.model.title.toLowerCase().includes(keyword.toLowerCase()) ||
        String(n.model.tags).toLowerCase().includes(keyword.toLowerCase())
      )
    );
  };

  render() {

    const {
      classes,
      open,
      creating,
      assemblies,
      projectId, // eslint-disable-line no-unused-vars
      entityId, // eslint-disable-line no-unused-vars
      assemblyId, // eslint-disable-line no-unused-vars
      onClose, // eslint-disable-line no-unused-vars
      onConfirm, // eslint-disable-line no-unused-vars
      flowStore, // eslint-disable-line no-unused-vars
      flowPresetStore, // eslint-disable-line no-unused-vars
      ...props
    } = this.props;

    const steps = this.getSteps();
    const { activeStep, template, selectedPreset, flow } = this.state;

    return (
      <Dialog
        open={Boolean(open)}
        modal="true"
        aria-labelledby="add-flow-dialog"
        onClose={this.onClose}
        onEnter={this.onEnter}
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
              data={flow}
              template={template}
              selected={selectedPreset}
              onChange={this.onTemplateChange}
              onPredefinedFlowSelect={this.onPredefinedFlowSelect}
              getPredefinedFlowIcon={this.getPredefinedFlowIcon}
              getPredefinedFlowTitle={this.getPredefinedFlowTitle}
              filterTree={this.filterTree}
              onCustomFlowSelect={this.onCustomFlowSelect}
            />
          }
          {activeStep === 1 &&
            <FlowSettings
              data={flow}
              template={template}
              selected={selectedPreset}
              assemblies={assemblies.toJS()}
              onChange={this.onChange}
            />
          }
          {activeStep === 2 &&
            <FlowSummary
              data={flow}
              template={template}
              selected={selectedPreset}
              assembly={this.getSelectedAssemblyName(flow.assemblyId)}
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
          <Button color="primary" variant="contained" onClick={this.onNext} disabled={!this.isValidStep()}>
            <FormattedMessage id="common.actions.next" />
          </Button>
          }
          {activeStep === steps.length - 1 &&
          <Button color="primary" variant="contained" onClick={this.onConfirm} disabled={creating}>
            {!creating ? <FormattedMessage id="common.actions.create" /> : <CircularProgress color="inherit" size={24} className={classes.buttonProgress}/>}
          </Button>
          }
        </DialogActions>
      </Dialog>
    );
  }
}

FlowModal.propTypes = {
  projectId: PropTypes.string,
  entityId: PropTypes.string,
  assemblyId: PropTypes.string,
  open: PropTypes.bool,
  onClose: PropTypes.func.isRequired,
  onConfirm: PropTypes.func.isRequired
};

export default compose(
  withStyles(styles),
  withMobileDialog()
)(FlowModal);
