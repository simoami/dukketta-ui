import React from 'react';
import PropTypes from 'prop-types';
import {inject, observer} from 'mobx-react';
import { NavLink } from 'react-router-dom';
import classNames from 'classnames';
import { withStyles } from '@material-ui/core';
import { Draggable, Droppable } from 'react-beautiful-dnd';
import List from '@material-ui/core/List/List';
import Collapse from '@material-ui/core/Collapse/Collapse';
import Typography from '@material-ui/core/Typography';
import DragIndicatorIcon from '@material-ui/icons/DragHandle';
import FolderIcon from '@material-ui/icons/Folder';
import FolderOpenIcon from '@material-ui/icons/FolderOpen';
import InflowIcon from 'components/SvgIcons/Inflow';
import OutflowIcon from 'components/SvgIcons/Outflow';
import DrawerRow from 'components/Drawer/DrawerRow';

const assemblyStyles = theme => ({
  assemblyContainer: {
  },
  inflow: {
    color: theme.standards.colors.natural.darkGreen
  },
  outflow: {
    color: theme.standards.colors.natural.lightRed
  },
  primary: {
    fontSize: theme.typography.pxToRem(12),
    paddingLeft: 0,
    paddingRight: 24
  },
  titleBlock: {
    display: 'flex',
    alignItems: 'center'
  },
  badge: {
    background: theme.palette.text.secondary,
    padding: `0 ${theme.spacing.unit / 2}px`,
    lineHeight: 1.5,
    borderRadius: 16,
    boxSizing: 'border-box',
    minWidth: 20,
    textAlign: 'center',
    color: theme.palette.common.white,
    fontSize: theme.typography.overline.fontSize,
    fontWeight: theme.typography.fontWeightMedium
  },
  elementInDrag: {
    zIndex: theme.zIndex.drawer + 1,
    cursor: 'grabbing',
    boxShadow: theme.shadows[8],
    backgroundColor: theme.standards.colors.gray[300]
  },
  emptyGroup: {
    textAlign: 'center'
  },
  addFlowButton: {
    //background: theme.palette.text.secondary,
    //color: theme.palette.common.white
  },
  containerInDrag: {
  },
  flowContainer: {
  }
});

const mapStateToProps = stores => ({
  viewStore: stores.viewStore,
  flowStore: stores.flowStore
});
@inject(mapStateToProps) @observer
class Assembly extends React.Component {

  onFlowSelect = flow => {
    const { flowStore, viewStore, selectedItem } = this.props;
    if (!selectedItem || selectedItem.id !== flow.id) {
      // save a call to load the flow. simulate a loaded flow for other view / tabs to reference.
      flowStore.setItem(flow);
      viewStore.setSelected(flow);
    }
  };

  onShowAssemblyMenu = assembly => event => {

    this.props.viewStore.setSelected(assembly);
    this.props.viewStore.toggleAssemblyContextMenu(event.currentTarget);
  };

  onShowFlowMenu = flow => event => {

    this.props.viewStore.setSelected(flow);
    this.props.viewStore.toggleFlowContextMenu(event.currentTarget);
  };

  onAddFlow = assembly => () => {

    this.props.viewStore.setSelected(assembly);
    this.props.viewStore.toggleCreateFlowDialog();
  };

  render() {

    const { classes, index, assembly, collapsed, onToggleAssembly } = this.props;
    const { flows = [] } = assembly;

    return (
      <Draggable key={'draggable-assembly-' + assembly.id} draggableId={assembly.id} index={index} type="FLOWGROUP">
        {(provided, snapshot) => (
          <div
            ref={provided.innerRef}
            {...provided.draggableProps}
            {...provided.dragHandleProps}
            className={
              classNames(
                'assembly',
                classes.assemblyContainer,
                provided.draggableProps.style,
                {
                  [classes.elementInDrag]: snapshot.isDragging
                }
              )
            }
          >
            <DrawerRow
              primary={
                <div className={classes.titleBlock}>
                  <div style={{ flex: 1 }}>{assembly.name}</div>
                  { collapsed && flows.length > 0 && <div className={classes.badge}>{flows.length}</div> }
                </div>
              }
              icon={snapshot.isDragging ? DragIndicatorIcon : collapsed ? FolderIcon : FolderOpenIcon }
              button
              action={{ tooltip: 'options', onClick: this.onShowAssemblyMenu(assembly) }}
              showActionOnHover
              onMouseUp={onToggleAssembly}
            />
            <Collapse in={!collapsed} timeout="auto" unmountOnExit>
              <Droppable key={'droppable-assembly-' + assembly.id} droppableId={assembly.id} type="FLOW">
                {(provided, snapshot) => (
                  <div ref={provided.innerRef}>
                    <List
                      component="div"
                      disablePadding
                      className={classNames(classes.flowContainer, {
                        [classes.containerInDrag]: snapshot.isDraggingOver
                      })}>
                      { flows.map((flow, index) => (
                        <Draggable key={'draggable-flow-' + flow.id} draggableId={flow.id} index={index} type="FLOW">
                          {(provided, snapshot) => (
                            <div
                              key={flow.id}
                              ref={provided.innerRef}
                              {...provided.draggableProps}
                              {...provided.dragHandleProps}
                              className={
                                classNames(
                                  provided.draggableProps.style,
                                  {
                                    [classes.elementInDrag]: snapshot.isDragging
                                  }
                                )
                              }
                            >
                              <DrawerRow
                                primary={flow.name}
                                icon={flow.type === 'inflow' ?
                                  <InflowIcon className={classNames(classes.inflow)}/> :
                                  <OutflowIcon className={classNames(classes.outflow)}/>
                                }
                                button
                                action={{ tooltip: 'Options', onClick: this.onShowFlowMenu(flow) }}
                                showActionOnHover
                                component={NavLink}
                                to={`/flow/${flow.id}`}
                                onClick={() => this.onFlowSelect(flow)}
                              />

                            </div>
                          )}
                        </Draggable>
                      ))}
                      {(!assembly.flows || !assembly.flows.length) && (
                        <DrawerRow
                          secondary={<Typography variant="caption" align="center">No flows in group</Typography>}
                          button
                          onClick={this.onAddFlow(assembly)}
                        />
                      )}
                    </List>
                    {provided.placeholder}
                  </div>
                )}
              </Droppable>

            </Collapse>
          </div>)
        }
      </Draggable>
    );
  }
}

Assembly.propTypes = {
  classes: PropTypes.any,
  index: PropTypes.number,
  assembly: PropTypes.any,
  collapsed: PropTypes.any,
  onToggleAssembly: PropTypes.any,
  flowStore: PropTypes.object,
  projectId: PropTypes.string,
  entityId: PropTypes.string
};

export default withStyles(assemblyStyles)(Assembly);