import React, { useEffect, useState, useCallback } from 'react'
import PropTypes from 'prop-types'
import { inject, Observer } from 'mobx-react'
import { compose } from 'recompose'
import { makeStyles } from '@material-ui/core/styles'
import { Link } from 'react-router-dom'
import Loadable from '@react-loadable/revised'
import Fade from '@material-ui/core/Fade'
import Button from '@material-ui/core/Button'
import CircularProgress from '@material-ui/core/CircularProgress'
import Divider from '@material-ui/core/Divider'
import Menu from '@material-ui/core/Menu'
import MenuItem from '@material-ui/core/MenuItem'
import ReportIcon from '@material-ui/icons/Equalizer'
import EditIcon from '@material-ui/icons/Edit'
import NoteAddIcon from '@material-ui/icons/NoteAdd'
import DeleteIcon from '@material-ui/icons/Delete'
import AddIcon from '@material-ui/icons/AddCircleOutline'
import ProjectTemplateModal from 'pages/projects/ProjectTemplateModal'
import ErrorBoundary from 'components/ErrorBoundary'
import { openConfirmDialog } from 'components/ConfirmationDialog'
import EmptyState from 'components/EmptyState'
import NoProjectsImage from 'components/SvgIcons/EmptyStates/NoProjects'
import { Trans } from 'react-i18next'
import Loader from 'components/Loader'
import withOrganization from 'core/helpers/hoc/withOrganization'
import { open as openCreateProjectModal } from 'pages/projects/ProjectModal'
import ProjectPageHeader from '../components/projectPageHeader'
import ProjectList from './components/ProjectList'
import ProjectToolbar from './components/ProjectToolbar'

const ProjectModal = Loadable({
  loader: () =>
    import(/* webpackChunkName: "project-modal" */ 'pages/projects/ProjectModal'),
  loading: () => null,
})

const useStyles = makeStyles(theme => ({
  content: theme.mixins.gutters({
    paddingTop: 25,
    paddingBottom: 25,
  }),
  bcLink: {
    display: 'flex',
    alignItems: 'center',
  },
  bcIcon: {
    color: theme.palette.grey[500],
    marginRight: theme.spacing(0.5),
    width: 20,
    height: 20,
  },
  leftIcon: {
    marginRight: theme.spacing(2),
  },
  toolbar: {
    background: 'white',
    boxShadow: '0 1px 0 rgba(0,0,0,0.04)',
    minHeight: theme.mixins.toolbar.minHeight,
    paddingLeft: theme.spacing(2),
    paddingRight: theme.spacing(2),
  },
  buttonProgress: {
    position: 'absolute',
    top: '50%',
    left: '50%',
    marginTop: -12,
    marginLeft: -12,
  },
  danger: {
    color: theme.palette.error.main,
  },
}))

const Projects = ({ organization, projects, getAllProjects, deleteProject, viewStore, projectStore }) => {
  const classes = useStyles()
  const [error, setError] = useState(null)
  const [loading, setLoading] = useState('')
  const [viewMode, setViewMode] = useState('list')

  const overLimit = organization?.maxProjects <= projects?.length
  const hasRows = projects?.length > 0

  const loadData = useCallback(async () => {
    try {
      setLoading('Loading projects')
      await getAllProjects()
    } catch (err) {
      console.error(err)
      setError(err)
    } finally {
      setLoading('')
    }
  }, [getAllProjects])

  const handleViewModeChange = useCallback((event, viewMode) => {
    viewMode && setViewMode(viewMode)
  }, [])

  const onShowCreateProject = useCallback(() => {
    openCreateProjectModal({
      onConfirm: async () => {
        await getAllProjects()
      },
    })
  }, [getAllProjects])

  const onShowEditProject = useCallback(() => {
    viewStore.toggleProjectContextMenu()
    openCreateProjectModal({
      projectId: viewStore.selected?.id,
      onConfirm: async () => {
        await getAllProjects()
      },
    })
  }, [viewStore, getAllProjects])

  const onShowCopyToTemplate = useCallback(() => {
    viewStore.toggleCreateProjectTemplateDialog()
  }, [viewStore])

  const handleDeleteProject = useCallback(() => {
    viewStore.toggleProjectContextMenu()
    openConfirmDialog({
      title: `Delete '${viewStore.selectedName}'?`,
      message: 'Are you sure you want to delete this project?',
      destructive: true,
      onConfirm: () => deleteProject(viewStore.selected),
    })
  }, [deleteProject, viewStore])

  useEffect(() => {
    loadData()
  }, [loadData, viewStore])

  const primaryAction = (
    <Button
      variant="contained"
      color="primary"
      onClick={onShowCreateProject}
    >
      Create A Project
    </Button>
  )
  const secondaryAction = (
    <Button
      variant="outlined"
      color="primary"
      onClick={onShowCreateProject}
    >
      Sample Project
    </Button>
  )

  const emptyStateProps = {
    header: 'Create your first project',
    description:
      'To start building your financial model, you will need to create a new project. All your projects will be listed here.',
    image: <NoProjectsImage />,
    imageWidth: 167,
    imageHeight: 82,
    primaryAction,
    secondaryAction,
  }

  return (
    <Observer>
      {() => (
        <div className={classes.content}>
          {loading && <Loader content={loading} backdrop />}
          <ErrorBoundary error={error}>
            <ProjectPageHeader
              title={<Trans i18nKey="navigation.projects" />}
              action={
                <Button
                  color="primary"
                  variant="contained"
                  startIcon={<AddIcon />}
                  disabled={overLimit}
                  onClick={onShowCreateProject}
                >
                  Add Project
                </Button>
              }
            />
            <ProjectToolbar viewMode={viewMode} onViewModeChange={handleViewModeChange} />
            {hasRows ? <ProjectList projects={projects} viewMode={viewMode} /> : null}
            {!hasRows ? !loading && <EmptyState {...emptyStateProps} /> : null}

            {projectStore.busy && (
              <CircularProgress
                color="inherit"
                className={classes.buttonProgress}
              />
            )}

            <Menu
              MenuListProps={{ disablePadding: true, dense: true }}
              anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
              getContentAnchorEl={null}
              transformOrigin={{ horizontal: 'right', vertical: 'top' }}
              TransitionComponent={Fade}
              anchorEl={viewStore.projectContextMenuEl}
              open={viewStore.isProjectContextMenuShown}
              onClose={() => viewStore.toggleProjectContextMenu()}
            >
              <MenuItem
                onClick={() => viewStore.toggleProjectContextMenu()}
                component={Link}
                to={`/reports/project/${viewStore.selected &&
                  viewStore.selected.id}`}
              >
                <ReportIcon className={classes.leftIcon} />
                View Reports
              </MenuItem>
              <MenuItem onClick={onShowEditProject}>
                <EditIcon className={classes.leftIcon} />
                Edit
              </MenuItem>
              <MenuItem onClick={onShowCopyToTemplate}>
                <NoteAddIcon className={classes.leftIcon} />
                Copy to Template...
              </MenuItem>
              <Divider role="separator" aria-hidden="true" />
              <MenuItem className={classes.danger} onClick={handleDeleteProject}>
                <DeleteIcon className={classes.leftIcon} />
                Delete
              </MenuItem>
            </Menu>

            <ProjectModal fullWidth />

            <ProjectTemplateModal
              fullWidth
              project={viewStore.selected}
              open={viewStore.isCreateTemplateProjectDialogShown}
              onClose={() => viewStore.toggleCreateProjectTemplateDialog()}
            />

          </ErrorBoundary>
        </div>
      )}
    </Observer>
  )
}

Projects.propTypes = {
  organization: PropTypes.object,
  projects: PropTypes.arrayOf(PropTypes.object),
  getAllProjects: PropTypes.func,
  deleteProject: PropTypes.func.isRequired,
  viewStore: PropTypes.object.isRequired,
  projectStore: PropTypes.object.isRequired,
}

const mapStateToProps = stores => ({
  viewStore: stores.viewStore,
  projectStore: stores.projectStore,
  deleteProject: stores.projectStore.destroy,
  getAllProjects: stores.projectStore.getAll,
  projects: stores.projectStore.items,
})

export default compose(
  withOrganization,
  inject(mapStateToProps),
)(Projects)
