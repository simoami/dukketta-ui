import React                  from 'react';
import PropTypes              from 'prop-types';
import { inject, observer }   from 'mobx-react';
import { NavLink }            from 'react-router-dom';
import { withStyles }         from '@material-ui/core/styles';

// Components
import List                   from '@material-ui/core/List';
import Typography             from '@material-ui/core/Typography';
import Menu                   from '@material-ui/core/Menu';
import MenuItem               from '@material-ui/core/MenuItem';
import Fade                   from '@material-ui/core/Fade';
import EditIcon               from '@material-ui/icons/BorderColor';
import Divider                from '@material-ui/core/Divider';
import MoreVertIcon           from '@material-ui/icons/MoreVert';
import DeleteIcon             from '@material-ui/icons/Delete';
import FileCopyIcon           from '@material-ui/icons/FileCopy';
import BusinessIcon           from '@material-ui/icons/Business';
import DrawerRow              from 'components/Drawer/DrawerRow';
import ConfirmationDialog     from 'components/ConfirmationDialog';

const styles = (theme) => ({
  leftIcon: {
    marginRight: theme.spacing.unit * 2
  },
  containerInDrag: {
  }
});

const mapStateToProps = stores => ({
  viewStore: stores.viewStore,
  flowStore: stores.flowStore,
  updateEntityById: stores.entityStore.updateById,
  destroyEntity: stores.entityStore.destroy,
  project: stores.projectStore.item,
  loading: stores.entityStore.loading,
  entities: stores.entityStore.items,
  selectedItem: stores.viewStore.selected
});

@inject(mapStateToProps) @observer
class EntityList extends React.Component {

  state = {
    collapsedAssemblies: {}
  };

  onAddEntity = () => {
    const { viewStore } = this.props;
    // const project = { id: projectId };
    // viewStore.setSelected(project);
    viewStore.setSelected(null);
    viewStore.toggleCreateEntityDialog();
  };

  onConfirmRenameEntity = name => {

    const { updateEntityById, selectedItem, projectId, entityId } = this.props;
    const item = {
      id: selectedItem.id,
      name,
      projectId,
      entityId
    };
    updateEntityById(item);
  };

  onConfirmDeleteEntity = () => {

    const { destroyEntity, selectedItem } = this.props;
    destroyEntity(selectedItem);
  };

  onConfirmDeleteFlow = () => {

    const { flowStore, selectedItem } = this.props;
    flowStore.destroy(selectedItem);
  };

  onConfirmCreateEditEntity = (entity) => {

    if (entity.id) {
      // todo Delete createDefaultAssembly from object on Edit
      this.props.entityStore.update(entity);
    } else {
      this.props.entityStore.create(entity);
    }
  };

  onShowEntityMenu = entity => event => {

    this.props.viewStore.setSelected(entity);
    this.props.viewStore.toggleEntityContextMenu(event.currentTarget)
  };

  render() {

    let { classes, viewStore, entities, loading, selectedItem } = this.props;
    const selectedName = selectedItem ? selectedItem.name : '';

    return (
      <React.Fragment>
        <List
          disablePadding>
          { entities.map((entity, index) => (
            <DrawerRow
              key={`entity-${index}`}
              primary={entity.name}
              icon={BusinessIcon}
              button
              component={NavLink}
              to={`/entities/${entity.id}`}
              // onClick={() => this.onFlowSelect(flow)}
              action={{ icon: MoreVertIcon, className: 'show-on-hover', tooltip: 'Options', onClick: this.onShowEntityMenu(entity) }}
            />
          ))}
          { entities.length === 0 && !loading && (
            <DrawerRow
              secondary={<Typography variant="caption" align="center">No entities in project</Typography>}
              button
              onClick={this.onAddEntity}
            />

          )}
        </List>

        <Menu
          getContentAnchorEl={null}
          anchorOrigin={{ horizontal: 'right', vertical: -4 }}
          TransitionComponent={Fade}
          anchorEl={viewStore.entityContextMenuEl}
          open={viewStore.isEntityContextMenuShown}
          onClose={viewStore.toggleEntityContextMenu}
        >
          <MenuItem onClick={viewStore.toggleRenameEntityDialog}><EditIcon className={classes.leftIcon}/>Rename</MenuItem>
          <Divider/>
          <MenuItem onClick={viewStore.toggleDeleteEntityPrompt}><DeleteIcon className={classes.leftIcon}/>Remove</MenuItem>
        </Menu>

        <Menu
          getContentAnchorEl={null}
          anchorOrigin={{ horizontal: 'right', vertical: -4 }}
          TransitionComponent={Fade}
          anchorEl={viewStore.flowContextMenuEl}
          open={viewStore.isFlowContextMenuShown}
          onClose={viewStore.toggleFlowContextMenu}
        >
          <MenuItem onClick={viewStore.toggleRenameFlowDialog}><EditIcon className={classes.leftIcon}/>Rename</MenuItem>
          <MenuItem onClick={viewStore.toggleDuplicateFlowDialog}><FileCopyIcon className={classes.leftIcon}/>Duplicate</MenuItem>
          <Divider/>
          <MenuItem onClick={viewStore.toggleDeleteFlowPrompt}><DeleteIcon className={classes.leftIcon}/>Remove</MenuItem>
        </Menu>

        <ConfirmationDialog
          open={viewStore.isDeleteEntityPromptShown}
          title={`Delete '${selectedName}'?`}
          subheading={'Are you sure you want to delete this item?'}
          destructive={true}
          onConfirm={this.onConfirmDeleteEntity}
          onClose={viewStore.toggleDeleteEntityPrompt}
        />
        <ConfirmationDialog
          open={viewStore.isDeleteFlowPromptShown}
          title={`Delete '${selectedName}'?`}
          subheading={'Are you sure you want to delete this item?'}
          destructive={true}
          onConfirm={this.onConfirmDeleteFlow}
          onClose={viewStore.toggleDeleteFlowPrompt}
        />

        {/*<FieldDialog*/}
        {/*  open={viewStore.isRenameEntityDialogShown}*/}
        {/*  title="Rename Entity"*/}
        {/*  confirmLabel="Rename"*/}
        {/*  fullWidth*/}
        {/*  maxWidth="xs"*/}
        {/*  fieldValue={selectedName}*/}
        {/*  onConfirm={this.onConfirmRenameEntity}*/}
        {/*  onClose={viewStore.toggleRenameEntityDialog}*/}
        {/*/>*/}

      </React.Fragment>
    );
  }
}

EntityList.propTypes = {
  classes: PropTypes.object.isRequired,
  entities: PropTypes.arrayOf(PropTypes.object),
  selectedItem: PropTypes.string,
  loading: PropTypes.bool,
  viewStore: PropTypes.object,
  projectId: PropTypes.string,
  flowStore: PropTypes.object
};

export default withStyles(styles)(EntityList);
