import React from 'react';
import PropTypes              from 'prop-types';
import { inject, observer }   from 'mobx-react';
import { compose }            from 'recompose';
import FieldDialog            from 'components/FieldDialog';

const RenameEntityDialog = ({viewStore, updateEntity, findEntities, id, ...props}) => {

  const onConfirm = name => {
    const data = {
      id,
      name
    };
    updateEntity(data)
      .then((item) => findEntities(item.projectId))
      .then(viewStore.toggleRenameEntityDialog);
  };

  return (
    <FieldDialog
      title="Rename Entity"
      confirmLabel="Rename"
      fullWidth
      maxWidth="xs"
      open={viewStore.isRenameEntityDialogShown}
      onConfirm={onConfirm}
      onClose={viewStore.toggleRenameEntityDialog}
      {...props}
    />
  );
};

RenameEntityDialog.propTypes = {
  viewStore: PropTypes.object.isRequired,
  updateEntity: PropTypes.func.isRequired,
  findEntities: PropTypes.func.isRequired,
  id: PropTypes.string
};

const mapStateToProps = stores => ({
  viewStore: stores.viewStore,
  updateEntity: stores.entityStore.update,
  findEntities: stores.entityStore.getAllByProjectId
});

export default compose(
  inject(mapStateToProps),
  observer
)(RenameEntityDialog);