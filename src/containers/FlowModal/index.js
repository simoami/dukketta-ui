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
  cashFlow: 'operating',
  profitLoss: 'indirect',
  profitLossSubcategory: '',
  balanceSheet: 'retained-earnings',
  balanceSheetSubcategory: '',
  type: 'outflow',
  unitPrice: 0,
  initialQuantity: 0,
  assetUsefulLife: 0
};

const initialState = {
  selectedPreset: null,
  template: null,
  activeStep: 0,
  creating: false,
  assemblyId: null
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

  componentDidUpdate() {

    if (this.props.open && !this.state.open) {
      this.onClose();
    }

    // if no assembly was previously assigned (case where user just added first assembly), then auto-assign first one
    if (!this.state.assemblyId && this.props.assemblies.length > 0) {
      this.setState({ assemblyId: this.getFirstAssembly() });
    }
  }

  static getDerivedStateFromProps(nextProps, prevState) {

    const open = !!(prevState && prevState.open);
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
    if (prevState.flow && !prevState.flow.assemblyId && nextProps.assemblies.length > 0) {
      return {
        assemblyId: nextProps.assemblies[0].id
      };
    }
    return null;
  }

  onEnter = () => {
    this.props.flowPresetStore.getAll();
    const newState = Object.assign({ flow: Object.assign({}, initialFlow) }, initialState);
    newState.assemblyId = this.props.assemblyId || this.getFirstAssembly();
    this.setState(newState);
  };

  onChange = name => ({ target }) => {

    const value = target.value;

    if (name === 'assemblyId') {
      this.setState({ assemblyId: value });
      return;
    }
    const flowState = {
      ...this.state.flow,
      [name]: value
    };
    // reset fs mapping if any relevant parameters are changed
    if (['type','cashFlow'].includes(name)) {
      flowState.profitLoss = 'none';
      flowState.profitLossSubcategory = '';
      flowState.balanceSheet = 'retained-earnings';
      flowState.balanceSheetSubcategory = '';
    }
    if (['profitLoss'].includes(name)) {
      flowState.profitLossSubcategory = '';
      flowState.balanceSheetSubcategory = '';
    }
    if (['balanceSheet'].includes(name)) {
      flowState.profitLoss = 'none';
      flowState.profitLossSubcategory = '';
      flowState.balanceSheetSubcategory = '';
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
        Object.assign(newState.flow, copy(selectedPreset.model, ['cashFlow', 'profitLoss', 'balanceSheet']));
        newState.flow.name = selectedPreset.model.title;
        newState.flow.type = selectedPreset.model.type;
        newState.flow.source = 'preset';
      } else {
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
    const assemblyId = this.state.assemblyId;
    const flow = Object.assign({ assemblyId }, this.state.flow);
    if (flow.profitLossSubcategory === 'none') {
      flow.profitLossSubcategory = null;
    }
    if (flow.balanceSheetSubcategory === 'none') {
      flow.balanceSheetSubcategory = null;
    }
    this.props.onConfirm(flow);
    this.state = { flow: Object.assign({}, initialFlow), open: false, assemblyId: '' };
  };

  onClose = () => {
    this.props.onClose();
  };

  isValidStep = () => {
    const { activeStep, template, selectedPreset, assemblyId, flow: { name, cashFlow, profitLoss, balanceSheet, type } } = this.state;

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
    return this.props.flowPresetStore.filterTree(n => !!n.model.type && n.model.title.toLowerCase().includes(keyword.toLowerCase()));
  };

  render() {

    /* eslint-disable no-unused-vars */
    const {
      classes,
      open,
      creating,
      assemblies,
      assemblyId,
      onClose,
      onConfirm,
      flowStore,
      flowPresetStore,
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
            />
          }
          {activeStep === 1 &&
            <FlowSettings
              data={flow}
              assemblyId={this.state.assemblyId}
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
  assemblyId: PropTypes.string,
  open: PropTypes.bool,
  onClose: PropTypes.func.isRequired,
  onConfirm: PropTypes.func.isRequired
};

export default compose(
  withStyles(styles),
  withMobileDialog()
)(FlowModal);
