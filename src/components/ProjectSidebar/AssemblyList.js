import React                  from 'react';
import PropTypes              from 'prop-types';
import { inject, observer }   from 'mobx-react';
import { withStyles }         from '@material-ui/core/styles';
import { DragDropContext, Droppable } from 'react-beautiful-dnd';

// Components
import List                   from '@material-ui/core/List';
import Fade                   from '@material-ui/core/Fade';
import Divider                from '@material-ui/core/Divider';
import Menu                   from '@material-ui/core/Menu';
import MenuItem               from '@material-ui/core/MenuItem';
import AddIcon                from '@material-ui/icons/Add';
import EditIcon               from '@material-ui/icons/BorderColor';
import DeleteIcon             from '@material-ui/icons/Delete';
import FileCopyIcon           from '@material-ui/icons/FileCopy';
import Assembly               from './Assembly';
import Typography from '@material-ui/core/Typography';
import DrawerRow from 'components/Drawer/DrawerRow';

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
  assemblies: stores.assemblyStore.items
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

  render() {

    const { classes, assemblies, viewStore, projectId, entityId, loading } = this.props;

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
                      collapsed={this.isCollapsed(assembly.id)}
                      projectId={projectId}
                      entityId={entityId}
                      onToggleAssembly={this.onToggleAssembly(assembly.id)}
                    />
                  ))}
                  { assemblies.length === 0 && !loading && (
                    <DrawerRow
                      secondary={<Typography variant="caption" align="center">No flows added yet</Typography>}
                      button
                    />
                  )}
                </List>
                {provided.placeholder}
              </div>
            )}
          </Droppable>

        </DragDropContext>

        <Menu
          MenuListProps={{ disablePadding: true, dense: true }}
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
          MenuListProps={{ disablePadding: true, dense: true }}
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

      </React.Fragment>
    );
  }
}

AssemblyList.propTypes = {
  classes: PropTypes.object.isRequired,
  assemblies: PropTypes.arrayOf(PropTypes.object),
  loading: PropTypes.bool,
  viewStore: PropTypes.object,
  projectId: PropTypes.string,
  entityId: PropTypes.string,
  assemblyStore: PropTypes.object,
  flowStore: PropTypes.object
};

export default withStyles(styles)(AssemblyList);
