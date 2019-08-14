import React from 'react';
import PropTypes from 'prop-types';
import { inject, observer } from 'mobx-react';
import { compose } from 'recompose';
import { FormattedMessage } from 'react-intl';
import { omit } from 'core/helpers/common';
import { FlowModalSchema } from 'core/helpers/validations';
import Dialog from '@material-ui/core/Dialog';
import DialogTitle from '@material-ui/core/DialogTitle';
import DialogContent from '@material-ui/core/DialogContent';
import DialogActions from '@material-ui/core/DialogActions';
import FlowTemplate from './steps/FlowTemplate';
import FlowSummary from './steps/FlowSummary';
import FlowSettings from './steps/FlowSettings';
import Wizard, { WizardStep } from './Wizard';

// const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));
const initialValues = {
  flow: {},
  template: null,
  selectedPreset: null,
  groupId: '',
  entityId: '',
  projectId: ''
};

const FlowModal = ({
  viewStore,
  flowPresetStore,
  createFlow,
  groupId,
  entityId,
  projectId,
  ...props
}) => {
  const onEnter = () => flowPresetStore.getAll();

  const onSubmit = (values, actions) => {
    createFlow(values.flow).then(() => {
      viewStore.toggleCreateFlowDialog();
      actions.setSubmitting(false);
    });
  };

  initialValues.flow.groupId = groupId || '';
  initialValues.flow.entityId = entityId || '';
  initialValues.flow.projectId = projectId || '';

  return (
    <Dialog
      open={viewStore.isCreateFlowDialogShown}
      modal="true"
      aria-labelledby="add-flow-dialog"
      onClose={viewStore.toggleCreateFlowDialog}
      onEnter={onEnter}
      {...omit(
        props,
        'projectId',
        'entityId',
        'groupId',
        'flowPresetStore',
        'createFlow'
      )}
    >
      <DialogTitle>Add Flow</DialogTitle>
      <Wizard
        initialValues={initialValues}
        validationSchema={FlowModalSchema}
        enableReinitialize={true}
        contentWrapper={DialogContent}
        actionsWrapper={DialogActions}
        onCancel={viewStore.toggleCreateFlowDialog}
        onSubmit={onSubmit}
      >
        <WizardStep
          title={<FormattedMessage id="flows.addFlow.steps.selectSetting" />}
          fields={['selectedPreset', 'template', 'flow.type']}
          disableNextStepOnInvalid
        >
          {({ values, setFieldValue, onNext }) => (
            <FlowTemplate
              values={values}
              setFieldValue={setFieldValue}
              onNext={onNext}
            />
          )}
        </WizardStep>

        <WizardStep
          title={<FormattedMessage id="flows.addFlow.steps.configure" />}
          fields={[
            'flow.name',
            'flow.description',
            'flow.groupId',
            'flow.cashFlow',
            'flow.balanceSheet',
            'flow.balanceSheetSubcategory',
            'flow.profitLoss',
            'flow.profitLossSubcategory'
          ]}
        >
          {({ values, setFieldValue }) => (
            <FlowSettings values={values} setFieldValue={setFieldValue} />
          )}
        </WizardStep>

        <WizardStep
          title={<FormattedMessage id="flows.addFlow.steps.review" />}
        >
          {({ values }) => <FlowSummary values={values} />}
        </WizardStep>
      </Wizard>
    </Dialog>
  );
};

FlowModal.propTypes = {
  viewStore: PropTypes.object.isRequired,
  flowPresetStore: PropTypes.object.isRequired,
  createFlow: PropTypes.func.isRequired,
  projectId: PropTypes.string,
  entityId: PropTypes.string,
  groupId: PropTypes.string
};

const mapStateToProps = stores => ({
  viewStore: stores.viewStore,
  createFlow: stores.flowStore.create,
  flowPresetStore: stores.flowPresetStore
});

export default compose(
  inject(mapStateToProps),
  observer
)(FlowModal);
