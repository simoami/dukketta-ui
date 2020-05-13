import React, { useEffect, useCallback } from 'react'
import PropTypes from 'prop-types'
import { compose } from 'recompose'
import { inject, Observer } from 'mobx-react'
import { makeStyles } from '@material-ui/core/styles'
import { NavLink, withRouter } from 'react-router-dom'
// Components
import CreateNewFolderIcon from '@material-ui/icons/CreateNewFolder'
import VisibilityIcon from '@material-ui/icons/Visibility'
import VisibilityOffIcon from '@material-ui/icons/VisibilityOff'
import SidebarSection from 'layouts/components/Sidebar/components/SidebarSection'
import SidebarRow from 'layouts/components/Sidebar/components/SidebarRow'
import GroupList from './GroupList'
import EntityList from './EntityList'

const useStyles = makeStyles(theme => ({
  projectRow: {
    display: 'flex',
    alignItems: 'center',
  },
  visibilityIcon: {
    opacity: 0.6,
    marginRight: theme.spacing(0.5),
  },
  leftIcon: {
    marginRight: theme.spacing(2),
  },
  separation: {
    marginTop: 6,
    marginBottom: 6,
  },
  iconButton: {
    display: 'flex',
    alignItems: 'center',
    '& .icon-circle': {
      marginRight: 8,
    },
    '& svg': {
      color: theme.palette.primary.main,
    },
    '& button': {
      textTransform: 'none',
      fontWeight: 400,
      margin: '0.1rem 0',
      paddingLeft: 5,
      paddingRight: 5,
      fontSize: '0.75rem',
      display: 'flex',
      justifyContent: 'flex-start',
    },
  },
}))

const AdapterNavLink = React.forwardRef((props, ref) => (
  <NavLink innerRef={ref} {...props} />
))
AdapterNavLink.displayName = 'AdapterNavLink'

const ProjectSidebar = ({
  match,
  project,
  entity,
  flow,
  groupStore,
  viewStore,
}) => {
  const classes = useStyles()
  let { params: { projectId, entityId, flowId } } = match
  if (flowId && flow) {
    entityId = flow.group.entity.id
    projectId = flow.group.entity.project.id
  }
  if (entityId && entity) {
    projectId = entity.projectId
  }

  const loadData = useCallback(id => {
    id && groupStore.getAll(id)
  }, [groupStore])

  const onAddEntity = useCallback(() => {
    viewStore.setSelected(null)
    viewStore.toggleCreateEntityDialog()
  }, [viewStore])

  const onAddFlow = useCallback(() => {
    viewStore.setSelected(null)
    viewStore.toggleCreateFlowDialog()
  }, [viewStore])

  const onAddGroup = useCallback(() => {
    viewStore.toggleCreateGroupDialog()
  }, [viewStore])

  const entitiesActions = [{ tooltip: 'Add Entity', onClick: onAddEntity }]

  const flowActions = [
    { tooltip: 'Add Flow', onClick: onAddFlow },
    {
      tooltip: 'Add Group',
      icon: CreateNewFolderIcon,
      onClick: onAddGroup,
    },
  ]

  useEffect(() => {
    loadData(entityId)
  }, [entityId, loadData])

  return (
    <Observer>
      {() => (
        <>
          <SidebarSection title="Project" disableGutters>
            <SidebarRow
              primary={
                <div className={classes.projectRow}>
                  {project && project.name}
                </div>
              }
              button
              component={AdapterNavLink}
              action={
                project
                  ? {
                    className: classes.visibilityIcon,
                    tooltip:
                      project.visibility !== 'private'
                        ? 'This project is shared'
                        : 'This project is private',
                    component:
                      project.visibility !== 'private'
                        ? VisibilityIcon
                        : VisibilityOffIcon,
                  }
                  : null
              }
              to={`/projects/${projectId}`}
              onClick={() => { }}
            />
          </SidebarSection>

          <SidebarSection
            title="Entities"
            actions={entitiesActions}
            showActionsOnHover
            disableGutters
          >
            <EntityList projectId={projectId} entityId={entityId} />
          </SidebarSection>

          <SidebarSection
            title="Flows"
            actions={entityId ? flowActions : []}
            showActionsOnHover
            disableGutters
          >
            {entityId && (
              <GroupList
                pressDelay={200}
                projectId={projectId}
                entityId={entityId}
              />
            )}
            {!entityId && (
              <SidebarRow secondary="Select an Entity to display flows" />
            )}
          </SidebarSection>
        </>
      )}
    </Observer>
  )
}

ProjectSidebar.propTypes = {
  project: PropTypes.object,
  entity: PropTypes.object,
  flow: PropTypes.object,
  viewStore: PropTypes.object.isRequired,
  groupStore: PropTypes.object.isRequired,
}

const mapStateToProps = stores => ({
  project: stores.projectStore.item,
  entity: stores.entityStore.item,
  flow: stores.flowStore.item,
  viewStore: stores.viewStore,
  groupStore: stores.groupStore,
})

export default compose(
  inject(mapStateToProps),
  withRouter
)(ProjectSidebar)
