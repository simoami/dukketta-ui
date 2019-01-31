import React                  from 'react';
import PropTypes              from 'prop-types';
import { inject, observer }   from 'mobx-react';
import { withStyles }         from '@material-ui/core/styles';
import { DragDropContext, Droppable } from 'react-beautiful-dnd';

// Components
import List                   from '@material-ui/core/List';
import ListItem               from '@material-ui/core/ListItem';
import ListItemText           from '@material-ui/core/ListItemText';
import Fade                   from '@material-ui/core/Fade';
import Divider                from '@material-ui/core/Divider';
import Menu                   from '@material-ui/core/Menu';
import MenuItem               from '@material-ui/core/MenuItem';
import ConfirmationDialog     from 'components/ConfirmationDialog';
import FieldDialog            from 'components/FieldDialog';
import AddIcon                from '@material-ui/icons/Add';
import EditIcon               from '@material-ui/icons/BorderColor';
import DeleteIcon             from '@material-ui/icons/Delete';
import FileCopyIcon           from '@material-ui/icons/FileCopy';
import Assembly               from './Assembly';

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
  assemblyStore: stores.assemblyStore,
  loading: stores.assemblyStore.loading,
  assemblies: stores.assemblyStore.items,
  selectedItem: stores.viewStore.selected
});

@inject(mapStateToProps) @observer
class AssemblyList extends React.Component {

  state = {
    collapsedAssemblies: {}
  };

  onToggleAssembly = id => event => {
    event.preventDefault();
    const newState = Object.assign({}, this.state.collapsedAssemblies);
    newState[id] = !newState[id];
    this.setState({ collapsedAssemblies: newState });
  };

  onShowCreateFlowDialog = () => {

    this.props.viewStore.toggleCreateFlowDialog();
  };

  isCollapsed = (id) => {
    return !!this.state.collapsedAssemblies[id];
  };

  onConfirmRenameAssembly = name => {

    const { assemblyStore, selectedItem, projectId, entityId } = this.props;
    const item = {
      id: selectedItem.id,
      name,
      projectId,
      entityId
    };
    assemblyStore.updateById(item);
  };

  onConfirmRenameFlow = name => {

    const { flowStore, selectedItem } = this.props;
    flowStore.updateById(selectedItem.id, { name });
  };

  onConfirmDeleteAssembly = () => {

    const { assemblyStore, selectedItem } = this.props;
    assemblyStore.destroy(selectedItem);
  };

  onConfirmDeleteFlow = () => {

    const { flowStore, selectedItem } = this.props;
    flowStore.destroy(selectedItem);
  };

  onDragEnd = (result) => {
    // dropped outside the list
    if (!result.destination) {
      return;
    }
    const { source: { index: oldIndex, droppableId: fromAssemblyId }, destination: { index: newIndex, droppableId: toAssemblyId } } = result;

    if (oldIndex !== newIndex || fromAssemblyId !== toAssemblyId) {
      if (result.type === 'FLOWGROUP') {
        this.props.assemblyStore.rearrange(oldIndex, newIndex);
      } else if (result.type === 'FLOW') {
        this.props.assemblyStore.rearrangeFlow(oldIndex, newIndex, fromAssemblyId, toAssemblyId);
      }
    }
  };

  onConfirmDuplicateFlow = (name) => {
    const { flowStore, selectedItem } = this.props;
    flowStore.duplicateById(selectedItem.id, { name });
  };

  render() {

    let { classes, assemblies, viewStore, entityBasePath, projectId, entityId, selectedItem } = this.props;
    const selectedName = selectedItem ? selectedItem.name : '';
    const duplicateFlowName = selectedItem ? `${selectedItem.name} copy` : '';

    return (
      <React.Fragment>
        <DragDropContext onDragEnd={this.onDragEnd}>
          <Droppable droppableId="droppable-assembly-list" type="FLOWGROUP">
            {(provided, snapshot) => (
              <div ref={provided.innerRef}>
                <List
                  disablePadding
                  className={snapshot.isDraggingOver ? classes.containerInDrag : ''}>
                  { assemblies.map((assembly, index) => (
                    <Assembly
                      key={`assembly-${index}`}
                      index={index}
                      assembly={assembly}
                      entityBasePath={entityBasePath}
                      collapsed={this.isCollapsed(assembly.id)}
                      projectId={projectId}
                      entityId={entityId}
                      onToggleAssembly={this.onToggleAssembly(assembly.id)}
                    />
                  ))}
                  { assemblies.length === 0 && (
                    <ListItem dense disableGutters>
                      <ListItemText
                        className="empty-list"
                        secondary={'No groups to display'} />
                    </ListItem>
                  )}
                </List>
                {provided.placeholder}
              </div>
            )}
          </Droppable>

        </DragDropContext>


        <Menu
          getContentAnchorEl={null}
          anchorOrigin={{ horizontal: 'right', vertical: -4 }}
          TransitionComponent={Fade}
          anchorEl={viewStore.assemblyContextMenuEl}
          open={viewStore.isAssemblyContextMenuShown}
          onClose={viewStore.toggleAssemblyContextMenu}
        >
          <MenuItem onClick={this.onShowCreateFlowDialog}><AddIcon className={classes.leftIcon}/>Add Flow</MenuItem>
          <Divider/>
          <MenuItem onClick={viewStore.toggleRenameAssemblyDialog}><EditIcon className={classes.leftIcon}/>Rename</MenuItem>
          <Divider/>
          <MenuItem onClick={viewStore.toggleDeleteAssemblyPrompt}><DeleteIcon className={classes.leftIcon}/>Remove</MenuItem>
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
          open={viewStore.isDeleteAssemblyPromptShown}
          title={`Delete '${selectedName}'?`}
          subheading={'Are you sure you want to delete this item?'}
          destructive={true}
          onConfirm={this.onConfirmDeleteAssembly}
          onClose={viewStore.toggleDeleteAssemblyPrompt}
        />
        <ConfirmationDialog
          open={viewStore.isDeleteFlowPromptShown}
          title={`Delete '${selectedName}'?`}
          subheading={'Are you sure you want to delete this item?'}
          destructive={true}
          onConfirm={this.onConfirmDeleteFlow}
          onClose={viewStore.toggleDeleteFlowPrompt}
        />

        <FieldDialog
          open={viewStore.isRenameAssemblyDialogShown}
          title="Rename Assembly"
          confirmLabel="Rename"
          fullWidth
          maxWidth="xs"
          fieldValue={selectedName}
          onConfirm={this.onConfirmRenameAssembly}
          onClose={viewStore.toggleRenameAssemblyDialog}
        />

        <FieldDialog
          open={viewStore.isRenameFlowDialogShown}
          title="Rename Flow"
          confirmLabel="Rename"
          fullWidth
          maxWidth="xs"
          fieldValue={selectedName}
          onConfirm={this.onConfirmRenameFlow}
          onClose={viewStore.toggleRenameFlowDialog}
        />

        <FieldDialog
          open={viewStore.isDuplicateFlowDialogShown}
          title="Duplicate Flow"
          confirmLabel="Duplicate"
          fullWidth
          maxWidth="xs"
          fieldValue={duplicateFlowName}
          onConfirm={this.onConfirmDuplicateFlow}
          onClose={viewStore.toggleDuplicateFlowDialog}
        />

      </React.Fragment>
    );
  }
}

AssemblyList.propTypes = {
  classes: PropTypes.object.isRequired,
  assemblies: PropTypes.arrayOf(PropTypes.object),
  selectedItem: PropTypes.string,
  loading: PropTypes.bool,
  viewStore: PropTypes.object,
  projectId: PropTypes.string,
  entityId: PropTypes.string,
  assemblyStore: PropTypes.object,
  flowStore: PropTypes.object
};

export default withStyles(styles)(AssemblyList);
