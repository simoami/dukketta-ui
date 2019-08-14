// import React from 'react';
// import PropTypes from 'prop-types';
// import { inject, observer } from 'mobx-react';
// import { compose } from 'recompose';
// import { withStyles } from '@material-ui/core/styles';
// import { copy, omit } from 'core/helpers/common';

// // Components
// import { FormattedMessage } from 'react-intl';
// import Dialog from '@material-ui/core/Dialog';
// import DialogContent from '@material-ui/core/DialogContent';
// import DialogActions from '@material-ui/core/DialogActions';
// import DialogTitle from '@material-ui/core/DialogTitle';
// import Button from '@material-ui/core/Button';
// import Divider from '@material-ui/core/Divider';
// import CircularProgress from '@material-ui/core/CircularProgress';
// import Stepper from '@material-ui/core/Stepper';
// import Step from '@material-ui/core/Step';
// import StepLabel from '@material-ui/core/StepLabel';
// import withMobileDialog from '@material-ui/core/withMobileDialog';
// import FlowTemplate from './steps/FlowTemplate';
// import FlowSettings from './steps/FlowSettings';
// import FlowSummary from './steps/FlowSummary';
// import InflowIcon from 'components/SvgIcons/Inflow';
// import OutflowIcon from 'components/SvgIcons/Outflow';
// import HelpIcon from 'components/HelpIcon';

// const styles = theme => ({
//   buttonProgress: {
//     position: 'absolute',
//     top: '50%',
//     left: '50%',
//     marginTop: -12,
//     marginLeft: -12
//   },
//   stepper: {
//     backgroundColor: theme.standards.colors.gray[200],
//     paddingTop: theme.spacing(2),
//     paddingBottom: theme.spacing(2)
//   },
//   inflow: {
//     color: theme.standards.colors.natural.darkGreen,
//     marginRight: theme.spacing(1 / 2)
//   },
//   outflow: {
//     color: theme.standards.colors.natural.lightRed,
//     marginRight: theme.spacing(1 / 2)
//   }
// });

// const initialFlow = {
//   name: '',
//   description: '',
//   groupId: null,
//   cashFlow: 'operating',
//   profitLoss: 'indirect',
//   profitLossSubcategory: '',
//   balanceSheet: 'equity',
//   balanceSheetSubcategory: 'retained-earnings',
//   type: 'outflow',
//   assetUsefulLife: 0
// };

// const initialState = {
//   flow: null,
//   selectedPreset: null,
//   template: null,
//   activeStep: 0,
//   creating: false
// };

// const getPredefinedFlowTitle = (node, isLeaf) => {
//   if (!isLeaf) return node.model.title;
//   return !node.model.description ? (
//     node.model.title
//   ) : (
//     <>
//       {node.model.title}
//       {node.model.description && (
//         <HelpIcon
//           key={`tooltip-${node.model.id}`}
//           text={node.model.description}
//         />
//       )}
//     </>
//   );
// };

// const getSteps = () => {
//   return ['selectSetting', 'configure', 'review'];
// };

// const presets = {
//   outflow: {
//     name: '',
//     description: '',
//     cashFlow: 'operating',
//     profitLoss: 'indirect',
//     profitLossSubcategory: '',
//     balanceSheet: 'equity',
//     balanceSheetSubcategory: 'retained-earnings',
//     type: 'outflow'
//   },
//   inflow: {
//     name: '',
//     description: '',
//     cashFlow: 'operating',
//     profitLoss: 'direct',
//     profitLossSubcategory: '',
//     balanceSheet: 'equity',
//     balanceSheetSubcategory: 'retained-earnings',
//     type: 'inflow'
//   },
//   capitalized: {
//     name: '',
//     description: '',
//     profitLoss: 'indirect',
//     profitLossSubcategory: 'depreciation',
//     cashFlow: 'investing',
//     balanceSheet: 'equity',
//     balanceSheetSubcategory: 'retained-earnings',
//     type: 'outflow'
//   },
//   loan: {
//     name: '',
//     description: '',
//     profitLoss: 'none',
//     profitLossSubcategory: '',
//     cashFlow: 'financing',
//     balanceSheet: 'liabilities',
//     balanceSheetSubcategory: 'debt',
//     type: 'loan',
//     loanData: {
//       loanType: 'simple',
//       loanAmount: 0,
//       loanTerm: 0,
//       interestRate: 0,
//       paymentsPerYear: 12,
//       compoundFrequency: 12,
//       extraPayment: 0,
//       finalAmount: 0,
//       interestOnlyPeriod: 0
//     }
//   }
// };

// const mapStateToProps = stores => ({
//   viewStore: stores.viewStore,
//   groups: stores.groupStore.items,
//   createFlow: stores.flowStore.create,
//   flowPresetStore: stores.flowPresetStore,
//   creating: stores.flowStore.creating
// });

// @inject(mapStateToProps)
// @observer
// class FlowModal extends React.Component {
//   state = {};
//   customPreset = null;

//   componentDidUpdate() {
//     const { flow = {} } = this.state;

//     // if no group was previously assigned (case where user just added first group), then auto-assign first one
//     if (!flow.groupId && this.props.groups.length > 0) {
//       const newFlow = {
//         ...flow,
//         groupId: this.getFirstGroup()
//       };
//       this.setState({ flow: newFlow });
//     }
//   }

//   static getDerivedStateFromProps(nextProps, prevState) {
//     const { flow: prevFlow = {} } = prevState;

//     if (!prevFlow.groupId && nextProps.groups.length > 0) {
//       return {
//         flow: {
//           ...prevFlow,
//           groupId: nextProps.groups[0].id
//         }
//       };
//     }
//     return null;
//   }

//   onEnter = () => {
//     const { projectId, entityId, groupId, flowPresetStore } = this.props;
//     flowPresetStore.getAll();

//     const newState = {
//       ...initialState,
//       flow: {
//         ...initialFlow,
//         projectId,
//         entityId,
//         groupId: groupId || this.getFirstGroup()
//       }
//     };
//     this.setState(newState);
//   };

//   onChange = name => ({ target }) => {
//     const value = target.value;

//     const flowState = {
//       ...this.state.flow,
//       [name]: value
//     };
//     // reset fs mapping if any relevant parameters are changed
//     if (['type', 'cashFlow'].includes(name)) {
//       flowState.profitLoss = 'none';
//       flowState.profitLossSubcategory = '';
//       flowState.balanceSheet = 'equity';
//       flowState.balanceSheetSubcategory = 'retained-earnings';
//     }
//     if (['profitLoss'].includes(name)) {
//       flowState.profitLossSubcategory = '';
//       if (value === 'none') {
//         flowState.balanceSheetSubcategory = '';
//       } else {
//         flowState.balanceSheetSubcategory = 'retained-earnings';
//       }
//     }
//     if (['balanceSheet'].includes(name)) {
//       flowState.profitLoss = 'none';
//       flowState.profitLossSubcategory = '';
//       flowState.balanceSheetSubcategory = '';
//     }
//     if (['balanceSheetSubcategory'].includes(name)) {
//       if (value === 'retained-earnings') {
//         if (flowState.profitLoss === 'none') {
//           flowState.profitLoss = '';
//           flowState.profitLossSubcategory = '';
//         }
//       } else {
//         if (flowState.profitLoss !== 'none') {
//           flowState.profitLoss = 'none';
//           flowState.profitLossSubcategory = '';
//         }
//       }
//     }
//     this.setState({ flow: flowState });
//   };

//   onTemplateChange = panel => (event, expanded) => {
//     if (!expanded) {
//       return;
//     }
//     this.setState({
//       template: expanded ? panel : false,
//       selectedPreset: null
//     });
//   };

//   onPredefinedFlowSelect = node => {
//     this.setState({ selectedPreset: node });
//   };

//   onCustomFlowSelect = type => () => {
//     if (type === 'inflow') {
//       this.customPreset = Object.assign({}, presets.inflow);
//     } else if (type === 'outflow') {
//       this.customPreset = Object.assign({}, presets.outflow);
//     } else if (type === 'capitalized') {
//       this.customPreset = Object.assign({}, presets.capitalized);
//     } else if (type === 'loan') {
//       this.customPreset = Object.assign({}, presets.loan);
//     }
//     this.onNext();
//   };

//   getFirstGroup = () => {
//     const items = this.props.groups;
//     return items.length ? items[0].id : '';
//   };

//   onNext = () => {
//     const { activeStep, template, selectedPreset, flow } = this.state;
//     const newState = {
//       flow,
//       activeStep: activeStep + 1
//     };
//     if (activeStep === 0) {
//       if (template === 'predefined') {
//         // apply selected predefined setting to flow
//         Object.assign(
//           newState.flow,
//           copy(selectedPreset.model, [
//             'type',
//             'cashFlow',
//             'profitLoss',
//             'balanceSheet',
//             'profitLossSubcategory',
//             'balanceSheetSubcategory'
//           ])
//         );
//         newState.flow.name = selectedPreset.model.title;
//         newState.flow.source = 'preset';
//       } else {
//         Object.assign(newState.flow, this.customPreset);
//         newState.flow.source = 'custom';
//       }
//     }
//     this.setState(newState);
//   };

//   onBack = () => {
//     const { activeStep } = this.state;
//     this.setState({
//       activeStep: activeStep - 1
//     });
//   };

//   onConfirm = () => {
//     const { flow } = this.state;
//     const { viewStore, createFlow } = this.props;
//     createFlow(flow).then(viewStore.toggleCreateFlowDialog);

//     this.state = {
//       initialState,
//       flow: {
//         ...initialFlow
//       }
//     };
//   };

//   isValidStep = () => {
//     const {
//       activeStep,
//       template,
//       selectedPreset,
//       flow: { name, groupId, cashFlow, profitLoss, balanceSheet, type }
//     } = this.state;

//     switch (activeStep) {
//       case 0:
//         return template === 'predefined' && !!selectedPreset;
//       case 1:
//         return !!(
//           groupId &&
//           name &&
//           cashFlow &&
//           profitLoss &&
//           balanceSheet &&
//           type
//         );
//       default:
//         return true;
//     }
//   };

//   getSelectedGroupName = id => {
//     const group = this.props.groups.find(a => a.id === id);
//     return group ? group.name : '';
//   };

//   getPredefinedFlowIcon = (node, isLeaf) => {
//     const { inflow, outflow } = this.props.classes;
//     if (!isLeaf) return null;
//     return node.model.type === 'outflow' ? (
//       <OutflowIcon className={outflow} />
//     ) : (
//       <InflowIcon className={inflow} />
//     );
//   };

//   filterTree = keyword => {
//     return this.props.flowPresetStore.filterTree(
//       n =>
//         !!n.model.type &&
//         (n.model.title.toLowerCase().includes(keyword.toLowerCase()) ||
//           String(n.model.tags)
//             .toLowerCase()
//             .includes(keyword.toLowerCase()))
//     );
//   };

//   render() {
//     const { classes, viewStore, creating, groups, ...props } = this.props;

//     const steps = getSteps();
//     const { activeStep, template, selectedPreset, flow } = this.state;

//     return (
//       <Dialog
//         open={viewStore.isCreateFlowDialogShown}
//         modal="true"
//         aria-labelledby="add-flow-dialog"
//         onClose={viewStore.toggleCreateFlowDialog}
//         onEnter={this.onEnter}
//         {...omit(
//           props,
//           'projectId',
//           'entityId',
//           'groupId',
//           'flowPresetStore',
//           'createFlow'
//         )}
//       >
//         <DialogTitle>Add Flow</DialogTitle>
//         <Stepper activeStep={activeStep} className={classes.stepper}>
//           {steps.map(key => (
//             <Step key={key}>
//               <StepLabel>
//                 <FormattedMessage id={`flows.addFlow.steps.${key}`} />
//               </StepLabel>
//             </Step>
//           ))}
//         </Stepper>
//         <Divider />
//         <DialogContent>
//           {activeStep === 0 && (
//             <FlowTemplate
//               data={flow}
//               template={template}
//               selected={selectedPreset}
//               onChange={this.onTemplateChange}
//               onPredefinedFlowSelect={this.onPredefinedFlowSelect}
//               getPredefinedFlowIcon={this.getPredefinedFlowIcon}
//               getPredefinedFlowTitle={getPredefinedFlowTitle}
//               filterTree={this.filterTree}
//               onCustomFlowSelect={this.onCustomFlowSelect}
//             />
//           )}
//           {activeStep === 1 && (
//             <FlowSettings
//               data={flow}
//               template={template}
//               selected={selectedPreset}
//               groups={groups.toJS()}
//               onChange={this.onChange}
//             />
//           )}
//           {activeStep === 2 && (
//             <FlowSummary
//               data={flow}
//               template={template}
//               selected={selectedPreset}
//               group={this.getSelectedGroupName(flow.groupId)}
//             />
//           )}
//         </DialogContent>
//         <DialogActions>
//           <Button color="primary" onClick={viewStore.toggleCreateFlowDialog}>
//             <FormattedMessage id="common.actions.cancel" />
//           </Button>
//           <Button
//             color="primary"
//             disabled={activeStep === 0}
//             onClick={this.onBack}
//           >
//             <FormattedMessage id="common.actions.back" />
//           </Button>
//           {activeStep < steps.length - 1 && (
//             <Button
//               color="primary"
//               variant="contained"
//               onClick={this.onNext}
//               disabled={!this.isValidStep()}
//             >
//               <FormattedMessage id="common.actions.next" />
//             </Button>
//           )}
//           {activeStep === steps.length - 1 && (
//             <Button
//               color="primary"
//               variant="contained"
//               onClick={this.onConfirm}
//               disabled={creating}
//             >
//               {!creating ? (
//                 <FormattedMessage id="common.actions.create" />
//               ) : (
//                 <CircularProgress
//                   color="inherit"
//                   size={24}
//                   className={classes.buttonProgress}
//                 />
//               )}
//             </Button>
//           )}
//         </DialogActions>
//       </Dialog>
//     );
//   }
// }

// FlowModal.propTypes = {
//   classes: PropTypes.object.isRequired,
//   viewStore: PropTypes.object,
//   projectId: PropTypes.string,
//   entityId: PropTypes.string,
//   groupId: PropTypes.string,
//   groups: PropTypes.arrayOf(PropTypes.object),
//   createFlow: PropTypes.func.isRequired,
//   flowPresetStore: PropTypes.object.isRequired,
//   creating: PropTypes.bool
// };

// export default compose(
//   withStyles(styles),
//   withMobileDialog()
// )(FlowModal);
