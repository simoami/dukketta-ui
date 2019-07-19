import React from 'react';
import PropTypes              from 'prop-types';
import { inject, observer }   from 'mobx-react';
import { compose }            from 'recompose';
import ConfirmationDialog     from 'components/ConfirmationDialog';

const DeleteFlowGroupDialog = ({viewStore, deleteFlowGroup, item, ...props}) => {

  const onConfirm = () => {
    deleteFlowGroup(item)
      .then(viewStore.toggleDeleteGroupPrompt);
  };

  return (
    <ConfirmationDialog
      title={`Delete '${viewStore.selectedName}'?`}
      subheading={'Are you sure you want to delete this item?'}
      destructive={true}
      open={viewStore.isDeleteGroupPromptShown}
      onConfirm={onConfirm}
      onClose={viewStore.toggleDeleteGroupPrompt}
      {...props}
    />
  );
};

DeleteFlowGroupDialog.propTypes = {
  viewStore: PropTypes.object.isRequired,
  deleteFlowGroup: PropTypes.func.isRequired,
  item: PropTypes.object
};

const mapStateToProps = stores => ({
  viewStore: stores.viewStore,
  deleteFlowGroup: stores.groupStore.destroy
});

export default compose(
  inject(mapStateToProps),
  observer
)(DeleteFlowGroupDialog);