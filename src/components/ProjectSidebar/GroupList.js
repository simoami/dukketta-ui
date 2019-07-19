import React from 'react';
import PropTypes from 'prop-types';
import { inject, observer } from 'mobx-react';
import { withStyles } from '@material-ui/core/styles';
import { DragDropContext, Droppable } from 'react-beautiful-dnd';

// Components
import List from '@material-ui/core/List';
import Fade from '@material-ui/core/Fade';
import Divider from '@material-ui/core/Divider';
import Menu from '@material-ui/core/Menu';
import MenuItem from '@material-ui/core/MenuItem';
import AddIcon from '@material-ui/icons/Add';
import EditIcon from '@material-ui/icons/BorderColor';
import DeleteIcon from '@material-ui/icons/Delete';
import FileCopyIcon from '@material-ui/icons/FileCopy';
import Group from './Group';
import Typography from '@material-ui/core/Typography';
import DrawerRow from 'components/Drawer/DrawerRow';

const styles = theme => ({
  leftIcon: {
    marginRight: theme.spacing.unit * 2
  },
  containerInDrag: {}
});

const mapStateToProps = stores => ({
  viewStore: stores.viewStore,
  flowStore: stores.flowStore,
  groupStore: stores.groupStore,
  loading: stores.groupStore.loading,
  groups: stores.groupStore.items
});

@inject(mapStateToProps)
@observer
class GroupList extends React.Component {
  state = {
    collapsedGroups: {}
  };

  onToggleGroup = id => event => {
    event.preventDefault();
    const newState = Object.assign({}, this.state.collapsedGroups);
    newState[id] = !newState[id];
    this.setState({ collapsedGroups: newState });
  };

  onShowCreateFlowDialog = () => {
    this.props.viewStore.toggleCreateFlowDialog();
  };

  isCollapsed = id => {
    return !!this.state.collapsedGroups[id];
  };

  onDragEnd = result => {
    // dropped outside the list
    if (!result.destination) {
      return;
    }
    const {
      source: { index: oldIndex, droppableId: fromGroupId },
      destination: { index: newIndex, droppableId: toGroupId }
    } = result;

    if (oldIndex !== newIndex || fromGroupId !== toGroupId) {
      if (result.type === 'FLOWGROUP') {
        this.props.groupStore.rearrange(oldIndex, newIndex);
      } else if (result.type === 'FLOW') {
        this.props.groupStore.rearrangeFlow(
          oldIndex,
          newIndex,
          fromGroupId,
          toGroupId
        );
      }
    }
  };

  render() {
    const {
      classes,
      groups,
      viewStore,
      projectId,
      entityId,
      loading
    } = this.props;

    return (
      <React.Fragment>
        <DragDropContext onDragEnd={this.onDragEnd}>
          <Droppable droppableId="droppable-group-list" type="FLOWGROUP">
            {(provided, snapshot) => (
              <div ref={provided.innerRef}>
                <List
                  disablePadding
                  className={
                    snapshot.isDraggingOver ? classes.containerInDrag : ''
                  }
                >
                  {groups.map((group, index) => (
                    <Group
                      key={`group-${index}`}
                      index={index}
                      group={group}
                      collapsed={this.isCollapsed(group.id)}
                      projectId={projectId}
                      entityId={entityId}
                      onToggleGroup={this.onToggleGroup(group.id)}
                    />
                  ))}
                  {groups.length === 0 && !loading && (
                    <DrawerRow
                      secondary={
                        <Typography variant="caption" align="center">
                          No flows added yet
                        </Typography>
                      }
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
          anchorEl={viewStore.groupContextMenuEl}
          open={viewStore.isGroupContextMenuShown}
          onClose={viewStore.toggleGroupContextMenu}
        >
          <MenuItem onClick={this.onShowCreateFlowDialog}>
            <AddIcon className={classes.leftIcon} />
            Add Flow
          </MenuItem>
          <Divider />
          <MenuItem onClick={viewStore.toggleRenameGroupDialog}>
            <EditIcon className={classes.leftIcon} />
            Rename
          </MenuItem>
          <Divider />
          <MenuItem onClick={viewStore.toggleDeleteGroupPrompt}>
            <DeleteIcon className={classes.leftIcon} />
            Remove
          </MenuItem>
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
          <MenuItem onClick={viewStore.toggleRenameFlowDialog}>
            <EditIcon className={classes.leftIcon} />
            Rename
          </MenuItem>
          <MenuItem onClick={viewStore.toggleDuplicateFlowDialog}>
            <FileCopyIcon className={classes.leftIcon} />
            Duplicate
          </MenuItem>
          <Divider />
          <MenuItem onClick={viewStore.toggleDeleteFlowPrompt}>
            <DeleteIcon className={classes.leftIcon} />
            Remove
          </MenuItem>
        </Menu>
      </React.Fragment>
    );
  }
}

GroupList.propTypes = {
  classes: PropTypes.object.isRequired,
  groups: PropTypes.arrayOf(PropTypes.object),
  loading: PropTypes.bool,
  viewStore: PropTypes.object,
  projectId: PropTypes.string,
  entityId: PropTypes.string,
  groupStore: PropTypes.object,
  flowStore: PropTypes.object
};

export default withStyles(styles)(GroupList);
