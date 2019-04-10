import React from 'react';
import PropTypes              from 'prop-types';
import { inject, observer }   from 'mobx-react';
import { compose }            from 'recompose';
import FieldDialog            from 'components/FieldDialog';

const RenameFlowGroupDialog = ({viewStore, updateFlowGroup, id, ...props}) => {

  const onConfirm = name => {
    const item = {
      id,
      name
    };
    updateFlowGroup(item)
      .then(viewStore.toggleRenameAssemblyDialog);
  };

  return (
    <FieldDialog
      title="Rename Group"
      confirmLabel="Rename"
      fullWidth
      maxWidth="xs"
      open={viewStore.isRenameAssemblyDialogShown}
      onConfirm={onConfirm}
      onClose={viewStore.toggleRenameAssemblyDialog}
      {...props}
    />
  );
};

RenameFlowGroupDialog.propTypes = {
  viewStore: PropTypes.object.isRequired,
  updateFlowGroup: PropTypes.func.isRequired,
  id: PropTypes.string
};

const mapStateToProps = stores => ({
  viewStore: stores.viewStore,
  updateFlowGroup: stores.assemblyStore.updateById
});

export default compose(
  inject(mapStateToProps),
  observer
)(RenameFlowGroupDialog);