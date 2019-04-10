import React from 'react';
import PropTypes              from 'prop-types';
import { inject, observer }   from 'mobx-react';
import { compose }            from 'recompose';
import FieldDialog            from 'components/FieldDialog';

const RenameFlowDialog = ({viewStore, updateFlow, id, ...props}) => {

  const onConfirm = name => {
    updateFlow(id, { name })
      .then(viewStore.toggleRenameFlowDialog);
  };

  return (
    <FieldDialog
      title="Rename Flow"
      confirmLabel="Rename"
      fullWidth
      maxWidth="xs"
      fieldValue={viewStore.selectedName}
      open={viewStore.isRenameFlowDialogShown}
      onConfirm={onConfirm}
      onClose={viewStore.toggleRenameFlowDialog}
      {...props}
    />
  );
};

RenameFlowDialog.propTypes = {
  viewStore: PropTypes.object.isRequired,
  updateFlow: PropTypes.func.isRequired,
  id: PropTypes.string
};

const mapStateToProps = stores => ({
  viewStore: stores.viewStore,
  updateFlow: stores.flowStore.updateById
});

export default compose(
  inject(mapStateToProps),
  observer
)(RenameFlowDialog);