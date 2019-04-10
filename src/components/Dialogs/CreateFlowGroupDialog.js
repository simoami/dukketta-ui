import React from 'react';
import PropTypes              from 'prop-types';
import { inject, observer }   from 'mobx-react';
import { compose }            from 'recompose';
import FieldDialog            from 'components/FieldDialog';

const CreateFlowGroupDialog = ({viewStore, createAssembly, entityId, projectId, ...props}) => {

  const onConfirm = name => {
    createAssembly({
      name,
      entityId,
      projectId
    })
      .then(viewStore.toggleCreateAssemblyDialog);
  };

  return (
    <FieldDialog
      title="Create New Group"
      subheading="Please enter a name for the group"
      confirmLabel="Create"
      fullWidth
      maxWidth="xs"
      onConfirm={onConfirm}
      onClose={viewStore.toggleCreateAssemblyDialog}
      open={viewStore.isCreateAssemblyDialogShown}
      {...props}
    />
  );
};

CreateFlowGroupDialog.propTypes = {
  viewStore: PropTypes.object.isRequired,
  createAssembly: PropTypes.func.isRequired,
  projectId: PropTypes.string,
  entityId: PropTypes.string
};

const mapStateToProps = stores => ({
  viewStore: stores.viewStore,
  createAssembly: stores.assemblyStore.create
});

export default compose(
  inject(mapStateToProps),
  observer
)(CreateFlowGroupDialog);