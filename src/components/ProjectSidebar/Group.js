import React from 'react'
import PropTypes from 'prop-types'
import { inject, Observer } from 'mobx-react'
import { withRouter, useParams } from 'react-router-dom'
import cn from 'classnames'
import { makeStyles } from '@material-ui/core/styles'
import { compose } from 'recompose'
import { Draggable, Droppable } from 'react-beautiful-dnd'
import List from '@material-ui/core/List/List'
import Collapse from '@material-ui/core/Collapse'
import Typography from '@material-ui/core/Typography'
import DragIndicatorIcon from '@material-ui/icons/DragHandle'
import FolderIcon from '@material-ui/icons/Folder'
import FolderOpenIcon from '@material-ui/icons/FolderOpen'
import { AiOutlineStop as EmptyIcon } from 'react-icons/ai'
import InflowIcon from 'components/SvgIcons/Inflow'
import OutflowIcon from 'components/SvgIcons/Outflow'
import LoanIcon from 'components/SvgIcons/Loan'
import Switch from 'components/Switch'
import Badge from 'components/Badge'
import SidebarRow from 'layouts/components/Sidebar/components/SidebarRow'
import { Track } from './Track'

const useStyles = makeStyles((theme) => ({
  groupContainer: {},
  flow: {
    paddingLeft: 48,
  },
  flowSelected: {
    fontWeight: theme.typography.fontWeightMedium,
  },
  inflow: {
    color: theme.standards.colors.natural.darkGreen,
  },
  outflow: {
    color: theme.standards.colors.natural.lightRed,
  },
  primary: {
    fontSize: theme.typography.pxToRem(12),
    paddingLeft: 0,
    paddingRight: 24,
  },
  titleBlock: {
    display: 'flex',
    alignItems: 'center',
  },
  badge: {
    // background: theme.palette.text.secondary,
    padding: theme.spacing(0, 0.25),
    boxSizing: 'border-box',
    minWidth: 24,
    // lineHeight: 1.5,
    // borderRadius: 16,
    // textAlign: 'center',
    // color: theme.palette.common.white,
    // fontSize: theme.typography.overline.fontSize,
    // fontWeight: theme.typography.fontWeightMedium,
    // marginRight: theme.spacing(0.5),
  },
  activeSwitch: {
    margin: -theme.spacing(),
  },
  elementInDrag: {
    zIndex: theme.zIndex.drawer + 1,
    cursor: 'grabbing',
    boxShadow: theme.shadows[8],
    backgroundColor: theme.standards.colors.gray[300],
  },
  emptyGroup: {
    textAlign: 'center',
  },
  addFlowButton: {
    // background: theme.palette.text.secondary,
    // color: theme.palette.common.white
  },
  noFlows: {
    marginLeft: theme.spacing(8),
    padding: theme.spacing(1, 0),
    color: theme.palette.text.secondary,
    display: 'flex',
    alignItems: 'center',
    '& svg': {
      marginRight: theme.spacing(0.5),
      width: 16,
      height: 16,
    },
  },
  containerInDrag: {},
  flowContainer: {},
}))

const Group = ({
  index,
  group,
  collapsed,
  onToggleGroup,
  setFlowStatus,
  viewStore,
  history,
}) => {
  const classes = useStyles()
  const { flowId } = useParams()

  const onFlowSelect = flow => {
    if (flowId !== flow.id) {
      viewStore.setSelected(flow)
      history.push(`/flows/${flow.id}`)
    }
  }

  const onShowGroupMenu = group => event => {
    viewStore.setSelected(group)
    viewStore.toggleGroupContextMenu(event.currentTarget)
  }

  const onShowFlowMenu = flow => event => {
    viewStore.setSelected(flow)
    viewStore.toggleFlowContextMenu(event.currentTarget)
  }

  // onChangeFlowGroupStatus = group => (event) => {
  // const { target: { checked} } = event;
  //   event.stopPropagation();
  //   setFlowGroupStatus(group, value);
  // };

  const onChangeFlowStatus = flow => event => {
    const {
      target: { checked },
    } = event
    event.stopPropagation()
    setFlowStatus(flow, checked)
  }

  const getFlowIcon = (flow, selected) => {
    if (flow.type === 'inflow') {
      return (
        <InflowIcon
          className={cn(
            {
              [classes.disabled]: flow.disabled,
            },
            classes.inflow
          )}
        />
      )
    } else if (flow.type === 'loan') {
      return (
        <LoanIcon
          className={cn({
            [classes.disabled]: flow.disabled,
          })}
        />
      )
    } else {
      return (
        <OutflowIcon
          className={cn(
            {
              [classes.disabled]: flow.disabled,
            },
            classes.outflow
          )}
        />
      )
    }
  }

  const { flows = [] } = group
  const groupActions = [
    {
      tooltip: 'Options',
      className: 'show-on-hover',
      onClick: onShowGroupMenu(group),
    },
  ]
  if (collapsed && flows.length > 0) {
    groupActions.unshift({
      component: Badge,
      className: classes.badge,
      priority: 'strong',
      text: flows.length,
    })
  }

  return (
    <Observer>
      {() => (
        <Draggable
          key={`draggable-group-${group.id}`}
          draggableId={group.id}
          index={index}
          type="FLOWGROUP"
        >
          {(provided, snapshot) => (
            <div
              ref={provided.innerRef}
              {...provided.draggableProps}
              {...provided.dragHandleProps}
              className={cn('group', classes.groupContainer, provided.draggableProps.style, {
                [classes.elementInDrag]: snapshot.isDragging,
              })}
            >
              <SidebarRow
                primary={group.name}
                // size="small"
                disabled={group.disabled}
                icon={
                  snapshot.isDragging
                    ? DragIndicatorIcon
                    : collapsed
                      ? (<Track><FolderIcon className={cn({ [classes.disabled]: group.disabled })} /></Track>)
                      : (<Track><FolderOpenIcon className={cn({ [classes.disabled]: group.disabled })} /></Track>)
                }
                button
                action={groupActions}
                onClick={onToggleGroup}
              />
              <Collapse in={!collapsed} timeout="auto" unmountOnExit>
                <Droppable key={`droppable-group-${group.id}`} droppableId={group.id} type="FLOW">
                  {(provided, snapshot) => (
                    <div ref={provided.innerRef}>
                      <List
                        component="div"
                        disablePadding
                        className={cn(classes.flowContainer, {
                          [classes.containerInDrag]: snapshot.isDraggingOver,
                        })}
                      >
                        {flows.map((flow, index) => (
                          <Draggable
                            key={`draggable-flow-${flow.id}`}
                            draggableId={flow.id}
                            index={index}
                            type="FLOW"
                          >
                            {(provided, snapshot) => (
                              <div
                                key={flow.id}
                                ref={provided.innerRef}
                                {...provided.draggableProps}
                                {...provided.dragHandleProps}
                                className={cn(provided.draggableProps.style, {
                                  [classes.elementInDrag]: snapshot.isDragging,
                                })}
                              >
                                <SidebarRow
                                  // size="small"
                                  selected={flow.id === flowId}
                                  disabled={flow.disabled}
                                  className={classes.flow}
                                  primary={flow.name}
                                  primaryTypographyProps={{
                                    className: cn({ [classes.flowSelected]: flow.id === flowId }),
                                  }}
                                  icon={<Track>{getFlowIcon(flow, flow.id === flowId)}</Track>}
                                  button
                                  disableRipple
                                  action={[
                                    {
                                      component: Switch,
                                      tooltip: flow.disabled
                                        ? 'Turn on this flow'
                                        : 'Turn off this flow',

                                      className: cn('show-on-hover', classes.activeSwitch),
                                      size: 'small',
                                      tooltipPlacement: 'top',
                                      checked: !flow.disabled,
                                      onClick: onChangeFlowStatus(flow),
                                    },
                                    {
                                      tooltip: 'Options',
                                      className: 'show-on-hover',
                                      onClick: onShowFlowMenu(flow),
                                    },
                                  ]}
                                  onClick={() => onFlowSelect(flow)}
                                />
                              </div>
                            )}
                          </Draggable>
                        ))}
                        {(!group.flows || !group.flows.length) && (
                          <Typography variant="body2" align="center" className={classes.noFlows}>
                            <EmptyIcon /> Nothing here yet
                          </Typography>
                        )}
                      </List>
                      {provided.placeholder}
                    </div>
                  )}
                </Droppable>
              </Collapse>
            </div>
          )}
        </Draggable>
      )}
    </Observer>
  )
}

Group.propTypes = {
  classes: PropTypes.any,
  index: PropTypes.number,
  group: PropTypes.any,
  flow: PropTypes.object,
  collapsed: PropTypes.any,
  onToggleGroup: PropTypes.any,
  flowStore: PropTypes.object,
  projectId: PropTypes.string,
  entityId: PropTypes.string,
}

const mapStateToProps = stores => ({
  viewStore: stores.viewStore,
  flow: stores.flowStore.item,
  setFlowGroupStatus: stores.groupStore.setStatus,
  setGroupFlowStatus: stores.groupStore.setGroupFlowStatus,
  setFlowStatus: stores.flowStore.setStatus,
})

export default compose(
  inject(mapStateToProps),
  withRouter
)(Group)
