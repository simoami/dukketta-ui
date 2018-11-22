import React from 'react';
import {inject, observer} from 'mobx-react';
import { NavLink } from 'react-router-dom';
import PropTypes from 'prop-types';
import classNames from 'classnames';
import { withStyles } from '@material-ui/core';
import { Draggable, Droppable } from 'react-beautiful-dnd';
import List from '@material-ui/core/List/List';
import ListItem from '@material-ui/core/ListItem/ListItem';
import ListItemIcon from '@material-ui/core/ListItemIcon/ListItemIcon';
import ListItemText from '@material-ui/core/ListItemText/ListItemText';
import ListItemSecondaryAction from '@material-ui/core/ListItemSecondaryAction/ListItemSecondaryAction';
import Collapse from '@material-ui/core/Collapse/Collapse';
import IconButton from '@material-ui/core/IconButton/IconButton';
import Typography from '@material-ui/core/Typography';
import DragIndicatorIcon from '@material-ui/icons/DragHandle';
import ExpandMoreIcon from '@material-ui/icons/ExpandMore';
import MoreVertIcon from '@material-ui/icons/MoreVert';
import InflowIcon from 'components/SvgIcons/Inflow';
import OutflowIcon from 'components/SvgIcons/Outflow';
// import AddIcon from '@material-ui/icons/AddCircle';

const assemblyStyles = theme => ({
  assemblyContainer: {
  },
  assembly: {
    backgroundColor: theme.standards.colors.gray[100],
    borderRadius: 2,
    boxShadow: '0 1px 2px rgba(0,0,0,0.08)',
    '&:hover': {
      backgroundColor: theme.standards.colors.gray[100]
    }
  },
  inflow: {
    color: theme.standards.colors.natural.darkGreen
  },
  outflow: {
    color: theme.standards.colors.natural.lightRed
  },
  flowList: {
    paddingTop: theme.spacing.unit / 2
  },
  flowContainer: {
    marginBottom: theme.spacing.unit / 2
  },
  flow: {
    paddingTop: theme.spacing.unit / 1.5,
    paddingBottom: theme.spacing.unit / 1.5,
    borderRadius: 2,
    '&.active': {
      background: theme.standards.colors.gray[1000],
      '& .label-primary, & .icon': {
        color: theme.palette.common.white,
        fill: theme.palette.common.white
      },
      '&+div svg': {
        color: theme.palette.common.white
      }
    }

  },
  primary: {
    paddingLeft: 0,
    paddingRight: 24
  },
  secondary: {
    fontSize: theme.typography.pxToRem(12),
    fontWeight: theme.typography.fontWeightRegular,
    paddingLeft: 0,
    paddingRight: 24,
    maxHeight: '3em',
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    display: '-webkit-box',
    '-webkit-line-clamp': 2,
    '-webkit-box-orient': 'vertical'
  },
  assemblyGutters: {
    paddingLeft: theme.spacing.unit,
    paddingRight: theme.spacing.unit
  },
  flowGutters: {
    paddingLeft: theme.spacing.unit * 2,
    paddingRight: theme.spacing.unit
  },
  dragHandle: {
    color: theme.standards.colors.gray[500],
    verticalAlign: 'middle',
    cursor: 'grab',
    width: 24,
    height: 24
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

    let {classes, index, assembly, entityBasePath, collapsed, onToggleAssembly} = this.props;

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
            <ListItem
              button
              dense
              disableRipple
              classes={{
                button: classes.assembly,
                gutters: classes.assemblyGutters
              }}
              onMouseUp={onToggleAssembly}
            >
              <ListItemIcon className="icon">
                <React.Fragment>
                  { snapshot.isDragging && <DragIndicatorIcon className={classes.dragHandle}/> }
                  { !snapshot.isDragging && <ExpandMoreIcon className={collapsed ? 'twisty-icon collapsed' : 'twisty-icon'}/> }
                </React.Fragment>
              </ListItemIcon>
              <ListItemText
                className={classes.primary}
                primary={assembly.name}
              />
              <ListItemSecondaryAction>
                <IconButton
                  aria-label="Options"
                  aria-haspopup="true"
                  onClick={this.onShowAssemblyMenu(assembly)}
                ><MoreVertIcon viewBox="-2 -2 28 28"/></IconButton>
              </ListItemSecondaryAction>
            </ListItem>
            <Collapse in={!collapsed} timeout="auto" unmountOnExit>
              <Droppable key={'droppable-assembly-' + assembly.id} droppableId={assembly.id} type="FLOW">
                {(provided, snapshot) => (
                  <div ref={provided.innerRef}>

                    <List
                      component="div" disablePadding
                      className={
                        classNames(
                          classes.flowList,
                          {
                            [classes.containerInDrag]: snapshot.isDraggingOver
                          }
                        )
                      }>

                      {(assembly.flows || []).map((flow, index) => (
                        <Draggable key={'draggable-flow-' + flow.id} draggableId={flow.id} index={index} type="FLOW">
                          {(provided, snapshot) => (
                            <div
                              key={flow.id}
                              ref={provided.innerRef}
                              {...provided.draggableProps}
                              {...provided.dragHandleProps}
                              className={
                                classNames(
                                  classes.flowContainer,
                                  provided.draggableProps.style,
                                  {
                                    [classes.elementInDrag]: snapshot.isDragging
                                  }
                                )
                              }
                            >

                              <ListItem
                                className={classes.flow}
                                button
                                dense
                                classes={{
                                  gutters: classes.flowGutters
                                }}
                                component={NavLink}
                                to={`${entityBasePath}/flow/${flow.id}`}
                                onClick={() => this.onFlowSelect(flow)}
                              >

                                {flow.type === 'inflow' && (
                                  <ListItemIcon><InflowIcon className={classNames('icon', classes.inflow)}/></ListItemIcon>)}
                                {flow.type === 'outflow' && (
                                  <ListItemIcon><OutflowIcon className={classNames('icon', classes.outflow)}/></ListItemIcon>)}

                                <ListItemText
                                  disableTypography
                                  className={`label-primary ${classes.secondary}`}
                                  primary={flow.name}/>
                                <ListItemSecondaryAction>
                                  <IconButton
                                    size="small"
                                    aria-label="Options"
                                    aria-haspopup="true"
                                    className={classes.optionIcon}
                                    onClick={this.onShowFlowMenu(flow)}
                                  ><MoreVertIcon viewBox="-2 -2 28 28"/></IconButton>
                                </ListItemSecondaryAction>
                              </ListItem>
                            </div>
                          )}
                        </Draggable>
                      ))}
                      {(!assembly.flows || !assembly.flows.length) && (
                        <ListItem
                          className={classes.flow}
                          button
                          dense
                          classes={{
                            gutters: classes.flowGutters
                          }}
                          onClick={this.onAddFlow(assembly)}
                        >
                          <ListItemText
                            disableTypography
                            className={`label-primary ${classes.secondary}`}
                            secondary={<Typography variant="caption" align="center">No flows in group</Typography>}
                          />
                        </ListItem>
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
  entityBasePath: PropTypes.any,
  collapsed: PropTypes.any,
  onToggleAssembly: PropTypes.any,
  flowStore: PropTypes.object,
  projectId: PropTypes.string,
  entityId: PropTypes.string
};

export default withStyles(assemblyStyles)(Assembly);