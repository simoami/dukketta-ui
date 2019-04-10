import React from 'react';
import PropTypes              from 'prop-types';
import { inject, observer }   from 'mobx-react';
import { compose }            from 'recompose';
import ConfirmationDialog     from 'components/ConfirmationDialog';

const DeleteFlowDialog = ({viewStore, deleteFlow, item, ...props}) => {

  const onConfirm = () => {
    deleteFlow(item)
      .then(viewStore.toggleDeleteFlowPrompt);
  };

  return (
    <ConfirmationDialog
      title={`Delete '${viewStore.selectedName}'?`}
      subheading={'Are you sure you want to delete this item?'}
      destructive={true}
      open={viewStore.isDeleteFlowPromptShown}
      onConfirm={onConfirm}
      onClose={viewStore.toggleDeleteFlowPrompt}
      {...props}
    />
  );
};

DeleteFlowDialog.propTypes = {
  viewStore: PropTypes.object.isRequired,
  deleteFlow: PropTypes.func.isRequired,
  item: PropTypes.object
};

const mapStateToProps = stores => ({
  viewStore: stores.viewStore,
  deleteFlow: stores.flowStore.destroy
});

export default compose(
  inject(mapStateToProps),
  observer
)(DeleteFlowDialog);