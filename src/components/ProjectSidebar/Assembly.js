import React from 'react';
import PropTypes from 'prop-types';
import {inject, observer} from 'mobx-react';
import {withRouter} from 'react-router-dom';
import cn from 'classnames';
import { withStyles } from '@material-ui/core';
import { compose } from 'recompose';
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
import Switch from 'components/Switch';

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
  activeSwitch: {},
  disabled: {
    opacity: 0.5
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
  flowStore: stores.flowStore,
  flow: stores.flowStore.item,
  setFlowGroupStatus: stores.assemblyStore.setStatus,
  setAssemblyFlowStatus: stores.assemblyStore.setAssemblyFlowStatus,
  setFlowStatus: stores.flowStore.setStatus
});
@inject(mapStateToProps) @observer
class Assembly extends React.Component {

  onFlowSelect = flow => {
    const { flowStore, viewStore, selectedItem, history } = this.props;
    if (!selectedItem || selectedItem.id !== flow.id) {
      // save a call to load the flow. simulate a loaded flow for other view / tabs to reference.
      flowStore.setItem(flow);
      viewStore.setSelected(flow);
      history.push(`/flows/${flow.id}`);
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

  // onChangeFlowGroupStatus = assembly => (event) => {
  // const { target: { checked} } = event;
  //   event.stopPropagation();
  //   this.props.setFlowGroupStatus(assembly, value);
  // };

  onChangeFlowStatus = flow => (event) => {
    const { target: { checked} } = event;
    event.stopPropagation();
    this.props.setFlowStatus(flow, checked);
  };

  render() {

    const { classes, index, assembly, flow: selectedFlow, collapsed, onToggleAssembly } = this.props;
    const { flows = [] } = assembly;
    return (
      <Draggable key={'draggable-assembly-' + assembly.id} draggableId={assembly.id} index={index} type="FLOWGROUP">
        {(provided, snapshot) => (
          <div
            ref={provided.innerRef}
            {...provided.draggableProps}
            {...provided.dragHandleProps}
            className={
              cn(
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
                  <div className={cn({[classes.disabled]: assembly.disabled })} style={{ flex: 1 }}>{assembly.name}</div>
                  { collapsed && flows.length > 0 && <div className={classes.badge}>{flows.length}</div> }
                  {/*<Switch*/}
                  {/*  className={cn('show-on-hover', classes.activeSwitch)}*/}
                  {/*  checked={!assembly.disabled}*/}
                  {/*  onChange={this.onChangeFlowGroupStatus(assembly)}*/}
                  {/*/>*/}
                </div>
              }
              icon={snapshot.isDragging ? DragIndicatorIcon : collapsed ?
                <FolderIcon className={cn({[classes.disabled]: assembly.disabled })} /> :
                <FolderOpenIcon className={cn({[classes.disabled]: assembly.disabled })} />
              }
              button
              action={{ tooltip: 'Options', className: 'show-on-hover', onClick: this.onShowAssemblyMenu(assembly) }}
              onClick={onToggleAssembly}
            />
            <Collapse in={!collapsed} timeout="auto" unmountOnExit>
              <Droppable key={'droppable-assembly-' + assembly.id} droppableId={assembly.id} type="FLOW">
                {(provided, snapshot) => (
                  <div ref={provided.innerRef}>
                    <List
                      component="div"
                      disablePadding
                      className={cn(classes.flowContainer, {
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
                                cn(
                                  provided.draggableProps.style,
                                  {
                                    [classes.elementInDrag]: snapshot.isDragging
                                  }
                                )
                              }
                            >
                              <DrawerRow
                                selected={!!selectedFlow && flow.id === selectedFlow.id}
                                primary={
                                  <div className={classes.titleBlock}>
                                    <div className={cn({[classes.disabled]: flow.disabled })} style={{ flex: 1 }}>{flow.name}</div>
                                    <Switch
                                      tooltip={flow.disabled ? 'Turn on this flow' : 'Turn off this flow'}
                                      className={cn('show-on-hover', classes.activeSwitch)}
                                      checked={!flow.disabled}
                                      onClick={this.onChangeFlowStatus(flow)}
                                    />
                                  </div>
                                }
                                icon={flow.type === 'inflow' ?
                                  <InflowIcon className={cn({[classes.disabled]: flow.disabled }, classes.inflow)} /> :
                                  <OutflowIcon className={cn({[classes.disabled]: flow.disabled }, classes.outflow)} />
                                }
                                button
                                disableRipple
                                action={{ tooltip: 'Options', className: 'show-on-hover', onClick: this.onShowFlowMenu(flow) }}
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

export default compose(
  withStyles(assemblyStyles),
  withRouter
)(Assembly);
