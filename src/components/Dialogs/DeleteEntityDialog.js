import React from 'react';
import PropTypes              from 'prop-types';
import { inject, observer }   from 'mobx-react';
import { compose }            from 'recompose';
import ConfirmationDialog            from 'components/ConfirmationDialog';

const DeleteEntityDialog = ({viewStore, deleteEntity, item, ...props}) => {

  const onConfirm = () => {
    deleteEntity(item)
      .then(viewStore.toggleDeleteEntityPrompt);
  };

  return (
    <ConfirmationDialog
      title={`Delete '${viewStore.selectedName}'?`}
      subheading={'Are you sure you want to delete this item?'}
      destructive={true}
      open={viewStore.isDeleteEntityPromptShown}
      onConfirm={onConfirm}
      onClose={viewStore.toggleDeleteEntityPrompt}
      {...props}
    />
  );
};

DeleteEntityDialog.propTypes = {
  viewStore: PropTypes.object.isRequired,
  deleteEntity: PropTypes.func.isRequired,
  item: PropTypes.object
};

const mapStateToProps = stores => ({
  viewStore: stores.viewStore,
  deleteEntity: stores.entityStore.destroy
});

export default compose(
  inject(mapStateToProps),
  observer
)(DeleteEntityDialog);