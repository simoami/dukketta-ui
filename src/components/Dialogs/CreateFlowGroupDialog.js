import React from 'react';
import PropTypes              from 'prop-types';
import { inject, observer }   from 'mobx-react';
import { compose }            from 'recompose';
import FieldDialog            from 'components/FieldDialog';

const CreateFlowGroupDialog = ({viewStore, createGroup, entityId, projectId, ...props}) => {

  const onConfirm = name => {
    createGroup({
      name,
      entityId,
      projectId
    })
      .then(viewStore.toggleCreateGroupDialog);
  };

  return (
    <FieldDialog
      title="Create New Group"
      subheading="Please enter a name for the group"
      confirmLabel="Create"
      fullWidth
      maxWidth="xs"
      onConfirm={onConfirm}
      onClose={viewStore.toggleCreateGroupDialog}
      open={viewStore.isCreateGroupDialogShown}
      {...props}
    />
  );
};

CreateFlowGroupDialog.propTypes = {
  viewStore: PropTypes.object.isRequired,
  createGroup: PropTypes.func.isRequired,
  projectId: PropTypes.string,
  entityId: PropTypes.string
};

const mapStateToProps = stores => ({
  viewStore: stores.viewStore,
  createGroup: stores.groupStore.create
});

export default compose(
  inject(mapStateToProps),
  observer
)(CreateFlowGroupDialog);