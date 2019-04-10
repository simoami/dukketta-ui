import React from 'react';
import PropTypes              from 'prop-types';
import { inject, observer }   from 'mobx-react';
import { compose }            from 'recompose';
import FieldDialog            from 'components/FieldDialog';

const DuplicateFlowDialog = ({viewStore, duplicateFlow, flowId, ...props}) => {

  const onConfirm = (name) => {
    duplicateFlow(flowId, { name })
      .then(viewStore.toggleDuplicateFlowDialog);
  };

  return (
    <FieldDialog
      title="Duplicate Flow"
      confirmLabel="Duplicate"
      fullWidth
      maxWidth="xs"
      fieldValue={`${viewStore.selectedName} copy`}
      open={viewStore.isDuplicateFlowDialogShown}
      onConfirm={onConfirm}
      onClose={viewStore.toggleDuplicateFlowDialog}
      {...props}
    />
  );
};

DuplicateFlowDialog.propTypes = {
  viewStore: PropTypes.object.isRequired,
  duplicateFlow: PropTypes.func.isRequired,
  flowId: PropTypes.string
};

const mapStateToProps = stores => ({
  viewStore: stores.viewStore,
  duplicateFlow: stores.flowStore.duplicateById
});

export default compose(
  inject(mapStateToProps),
  observer
)(DuplicateFlowDialog);