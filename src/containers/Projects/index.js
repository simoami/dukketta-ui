import React, { useEffect, useState } from 'react'
import PropTypes from 'prop-types'
import { inject, Observer } from 'mobx-react'
import { compose } from 'recompose'
import { makeStyles } from '@material-ui/styles'
import { Link } from 'react-router-dom'
import Loadable from 'react-loadable'
import Fade from '@material-ui/core/Fade'
import Button from '@material-ui/core/Button'
import Toolbar from '@material-ui/core/Toolbar'
import Typography from '@material-ui/core/Typography'
import CircularProgress from '@material-ui/core/CircularProgress'
import Divider from '@material-ui/core/Divider'
import Menu from '@material-ui/core/Menu'
import MenuItem from '@material-ui/core/MenuItem'
import ReportIcon from '@material-ui/icons/Equalizer'
import EditIcon from '@material-ui/icons/Edit'
import NoteAddIcon from '@material-ui/icons/NoteAdd'
import DeleteIcon from '@material-ui/icons/Delete'
import AddIcon from '@material-ui/icons/AddCircle'
import BusinessIcon from '@material-ui/icons/Business'
import ProjectTemplateModal from 'containers/ProjectTemplateModal'
import Header from 'containers/Header'
import ErrorBoundary from 'components/ErrorBoundary'
import Content from 'components/Content'
import ConfirmationDialog from 'components/ConfirmationDialog'
import EmptyState from 'components/EmptyState'
import Breadcrumbs from '@material-ui/core/Breadcrumbs'
import NoProjectsImage from 'components/SvgIcons/EmptyStates/NoProjects'
import ProjectList from './components/ProjectList'

const ProjectModal = Loadable({
  loader: () =>
    import(/* webpackChunkName: "project-modal" */ 'containers/ProjectModal'),
  loading: () => null,
})

const EntityModal = Loadable({
  loader: () =>
    import(/* webpackChunkName: "entity-modal" */ 'containers/EntityModal'),
  loading: () => null,
})

const useStyles = makeStyles(theme => ({
  root: {
    height: '100%',
    zIndex: 1,
    overflow: 'hidden',
    position: 'relative',
    display: 'flex',
    alignItems: 'stretch',
    boxSizing: 'border-box',
  },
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
  iconLeft: {
    marginRight: theme.spacing(1 / 2),
    marginTop: -theme.spacing(1),
    marginBottom: -theme.spacing(1),
  },
  appBar: {
    zIndex: theme.zIndex.drawer + 1,
  },
  content: theme.mixins.gutters({
    paddingTop: 25,
    paddingBottom: 25,
  }),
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

const Projects = ({ busy, projects, selectedItem, getAllProjects, viewStore, projectStore }) => {
  const classes = useStyles()
  const [error, setError] = useState(null)

  useEffect(() => {
    loadData()
    viewStore.hideLoadingMask()
  }, [])

  const loadData = async () => {
    try {
      await getAllProjects()
    } catch (err) {
      console.error(err)
      setError(err)
    }
  }

  const onShowCreateProject = () => {
    viewStore.setSelected(null)
    viewStore.toggleCreateProjectDialog()
  }

  const onShowEditProject = () => {
    viewStore.toggleCreateProjectDialog()
  }

  const onShowCopyToTemplate = () => {
    viewStore.toggleCreateProjectTemplateDialog()
  }

  const onShowEditEntity = () => {
    viewStore.toggleCreateEntityDialog()
  }

  const onDeleteProject = () => {
    projectStore.destroy(viewStore.selected)
    viewStore.toggleDeleteProjectPrompt()
  }

  const onDeleteEntity = () => {
    projectStore.deleteProjectEntity(viewStore.selected)
    viewStore.toggleDeleteEntityPrompt()
  }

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
        <ErrorBoundary error={error}>
          <div className={classes.root}>
            <Header position="absolute" className={classes.appBar} noDrawer />

            <Content
              topToolbar={
                <Toolbar className={classes.toolbar}>
                  <Breadcrumbs style={{ flex: 1 }} aria-label="breadcrumb">
                    <Typography
                      color="textPrimary"
                      variant="body2"
                      className={classes.bcLink}
                    >
                      <BusinessIcon className={classes.bcIcon} />
                  Projects
                    </Typography>
                  </Breadcrumbs>
                  <Button color="primary" onClick={onShowCreateProject}>
                    <AddIcon className={classes.iconLeft} />
              Add Project
                  </Button>
                </Toolbar>
              }
            >
              <div className={classes.content}>
                <ProjectList projects={projects} />

                {!projects.length && !busy && <EmptyState {...emptyStateProps} />}
              </div>
            </Content>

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
              <MenuItem className={classes.danger} onClick={() => viewStore.toggleDeleteProjectPrompt()}>
                <DeleteIcon className={classes.leftIcon} />
          Delete
              </MenuItem>
            </Menu>

            <Menu
              MenuListProps={{ disablePadding: true, dense: true }}
              anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
              getContentAnchorEl={null}
              transformOrigin={{ horizontal: 'right', vertical: 'top' }}
              TransitionComponent={Fade}
              anchorEl={viewStore.entityContextMenuEl}
              open={viewStore.isEntityContextMenuShown}
              onClose={() => viewStore.toggleEntityContextMenu()}
            >
              <MenuItem onClick={onShowEditEntity}>
                <EditIcon className={classes.leftIcon} />
          Edit
              </MenuItem>
              <Divider role="separator" aria-hidden="true" />
              <MenuItem className={classes.danger} onClick={() => viewStore.toggleDeleteEntityPrompt()}>
                <DeleteIcon className={classes.leftIcon} />
          Delete
              </MenuItem>
            </Menu>

            <ConfirmationDialog
              title={`Delete '${viewStore.selectedName}'?`}
              subheading="Are you sure you want to delete this project?"
              destructive
              open={viewStore.isDeleteProjectPromptShown}
              onClose={() => viewStore.toggleDeleteProjectPrompt()}
              onConfirm={onDeleteProject}
            />

            <ConfirmationDialog
              title={`Delete '${viewStore.selectedName}'?`}
              subheading="Are you sure you want to delete this entity?"
              destructive
              open={viewStore.isDeleteEntityPromptShown}
              onClose={() => viewStore.toggleDeleteEntityPrompt()}
              onConfirm={onDeleteEntity}
            />

            <ProjectModal
              fullWidth
              project={viewStore.selected}
              open={viewStore.isCreateProjectDialogShown}
              onClose={() => viewStore.toggleCreateProjectDialog()}
            />

            <ProjectTemplateModal
              fullWidth
              project={viewStore.selected}
              open={viewStore.isCreateTemplateProjectDialogShown}
              onClose={() => viewStore.toggleCreateProjectTemplateDialog()}
            />

            <EntityModal
              key={`entity-modal-${selectedItem && selectedItem.id}`}
              fullWidth
              entity={selectedItem}
              projectId={selectedItem && selectedItem.projectId}
            />

            {/* <EntityModal */}
            {/*  key={viewStore.selected && viewStore.selected.id} */}
            {/*  fullWidth */}
            {/*  entity={viewStore.selected} */}
            {/*  open={viewStore.isCreateEntityDialogShown} */}
            {/*  onClose={() => viewStore.toggleCreateEntityDialog()} */}
            {/* /> */}
          </div>
        </ErrorBoundary>
      )}
    </Observer>
  )
}

Projects.propTypes = {
  busy: PropTypes.bool,
  projects: PropTypes.arrayOf(PropTypes.object),
  getAllProjects: PropTypes.func,
  selectedItem: PropTypes.object,
  viewStore: PropTypes.object.isRequired,
  projectStore: PropTypes.object.isRequired,
}

const mapStateToProps = stores => ({
  viewStore: stores.viewStore,
  selectedItem: stores.viewStore.selected,
  projectStore: stores.projectStore,
  getAllProjects: stores.projectStore.getAll,
  projects: stores.projectStore.items,
  busy: stores.projectStore.busy,
})

export default compose(
  inject(mapStateToProps)
)(Projects)
