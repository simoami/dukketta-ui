import React, { useEffect, useState, useCallback, useMemo } from 'react'
import PropTypes from 'prop-types'
import { inject, Observer } from 'mobx-react'
import { compose } from 'recompose'
import { FormattedDate } from 'react-intl'
import { Redirect } from 'react-router-dom'
import Loadable from '@react-loadable/revised'
import { makeStyles } from '@material-ui/core/styles'
import Grid from '@material-ui/core/Grid'
import CardHeader from '@material-ui/core/CardHeader'
import Typography from '@material-ui/core/Typography'
import green from '@material-ui/core/colors/green'
import AddIcon from '@material-ui/icons/AddCircleOutline'
import { parseDate } from 'core/helpers/common'
import Content from 'components/Content'
import DisplayField from 'components/DisplayField'
import ErrorBoundary from 'components/ErrorBoundary'
import { PanelHeader, PanelItem, Panel, PanelField, PanelAlert, PanelFooter } from 'components/Panel'
import Button from 'components/Button'
import { Trans } from 'react-i18next'
import { openConfirmDialog } from 'components/ConfirmationDialog'
import Loader from 'components/Loader'
import VisibilitySelector from 'components/VisibilitySelector/VisibilitySelector'
import UsersIcon from 'components/SvgIcons/Users'
import LockOutlinedIcon from '@material-ui/icons/LockOutlined'
import { withProject } from 'core/providers/project'
import { open as openCreateProjectModal } from 'pages/projects/ProjectModal'
import DuplicateFlowDialog from 'components/Dialogs/DuplicateFlowDialog'
import CreateFlowGroupDialog from 'components/Dialogs/CreateFlowGroupDialog'
import MemberList from './components/MemberList'
import TransferProjectDialog from './components/TransferProject/TransferProjectDialog'

const ProjectModal = Loadable({
  loader: () =>
    import(/* webpackChunkName: "project-modal" */ 'pages/projects/ProjectModal'),
  loading: () => null,
})

const EntityModal = Loadable({
  loader: () =>
    import(/* webpackChunkName: "entity-modal" */ 'pages/projects/EntityModal'),
  loading: () => null,
})

const FlowModal = Loadable({
  loader: () =>
    import(/* webpackChunkName: "flow-modal" */ 'pages/flows/components/FlowModal/FlowModal'),
  loading: () => null,
})

const MemberModal = Loadable({
  loader: () =>
    import(/* webpackChunkName: "member-modal" */ 'components/MemberModal'),
  loading: () => null,
})

const ROUTE_PROJECTS = '/projects'
const ROLE_PROJECT_OWNER = 'project_owner'
const ROLE_COLLABORATOR = 'collaborator'
// const ROLE_OBSERVER = 'observer'

const useStyles = makeStyles((theme) => ({
  root: {
    height: '100%',
    zIndex: 1,
    overflow: 'hidden',
    display: 'flex',
    alignItems: 'stretch',
    boxSizing: 'border-box',
    position: 'relative',
  },
  content: {
    margin: theme.spacing(3, 0),
    // [theme.breakpoints.up('md')]: {
    //   // maxWidth: 700
    // }
  },
  buttonProgress: {
    position: 'absolute',
    top: '50%',
    left: '50%',
    marginTop: -12,
    marginLeft: -12,
  },
  avatar: {
    backgroundColor: green[400],
    width: 40,
    height: 40,
  },
  header: {
    padding: 0,
  },
  // bcBox: {
  //   padding: theme.spacing(1, 2)
  // },
  // bcLink: {
  //   display: 'flex',
  //   alignItems: 'center'
  // },
  // bcIcon: {
  //   color: theme.palette.grey[500],
  //   marginRight: theme.spacing(0.5),
  //   width: 20,
  //   height: 20
  // },
  shareSwitch: {
    margin: theme.spacing(2, 0),
    marginLeft: theme.spacing(-1.5),
  },
  editButton: {
    marginLeft: theme.spacing(2),
  },
  sectionHeader: {
    display: 'flex',
    alignItems: 'center',
  },
  sectionTitle: {
    ...theme.typography.h6,
    flex: 1,
  },
  smallPanel: {
    paddingTop: 0,
    paddingBottom: 0,
  },
  emptyStateIcon: {
    fontSize: 32,
    color: theme.palette.grey[600],
    marginBottom: theme.spacing(0.5),
  },
  panelFooter: {
    backgroundColor: '#FAFCFC', // theme.palette.grey[50],
  },
}))

const Project = ({
  match,
  profile,
  project,
  selectedItem,
  getProject,
  updateProjectVisibility,
  deleteProject,
  transferProject,
  viewStore,
}) => {
  const classes = useStyles()
  const { params: { projectId } } = match
  const [error, setError] = useState(null)
  const [loading, setLoading] = useState('')
  const [redirect, setRedirect] = useState(null)
  const [showTransferProject, setShowTransferProject] = useState(false)

  const membershipRole = useMemo(() => {
    if (!profile || !project) return ''
    const membershipId = profile.currentMembership ? profile.currentMembership.id : null
    const membership = project.projectMemberships.find(pm => pm.membershipId === membershipId)
    return membership ? membership.role.slug : undefined
  }, [profile, project])

  const isOwner = membershipRole === ROLE_PROJECT_OWNER
  const isPrivate = !!(project && (project.visibility === 'private'))
  const visibleToCollaborators = !!(project && (project.visibility === 'collaborators'))
  const visibleToTeam = !!(project && (project.visibility === 'team'))
  const canEdit = isOwner || visibleToTeam || (visibleToCollaborators && membershipRole === ROLE_COLLABORATOR)
  const canAddCollaborators = !!(project && visibleToCollaborators && (isOwner || membershipRole === ROLE_COLLABORATOR))
  const canDelete = isOwner

  const [visibility, setVisibility] = useState('private')

  const loadData = useCallback(
    async (id) => {
      try {
        setLoading('Loading Project')
        await getProject(projectId)
      } catch (err) {
        setError(err)
      } finally {
        setLoading('')
      }
    },
    [getProject, projectId]
  )

  const handleShowEditProject = useCallback(() => {
    openCreateProjectModal({
      projectId: project?.id,
      onConfirm: async () => {
        await getProject(project.id)
      },
    })
  }, [project, getProject])

  const handleShowEditMembers = useCallback(() => {
    viewStore.setSelected(project)
    viewStore.toggleEditProjectMembersDialog()
  }, [project, viewStore])

  const handleChangeVisibility = useCallback(
    async (value) => {
      setVisibility(value)
      await updateProjectVisibility({
        id: projectId,
        visibility: value,
      })
      getProject(projectId)
    },
    [getProject, projectId, updateProjectVisibility]
  )

  const handleRemoveProject = useCallback(
    () => {
      openConfirmDialog({
        title: <Trans i18nKey="project.remove.confirmation.title" />,
        message: <Trans i18nKey="project.remove.confirmation.description" />,
        destructive: true,
        onConfirm: async () => {
          setLoading('Deleting Project')
          try {
            await deleteProject(project)
            setRedirect(ROUTE_PROJECTS)
          } finally {
            setLoading('')
          }
        },
      })
    }, [deleteProject, project])

  const handlePostCreateEntity = useCallback(() => {
    getProject(projectId)
  }, [getProject, projectId])

  const handleTransferProject = useCallback(async values => {
    try {
      setShowTransferProject(false)
      setLoading('Transferring Project')
      await transferProject(project, values.membershipId)
      if (isPrivate) {
        // not going to see a private project if transferred, so we redirect to projects
        setRedirect(ROUTE_PROJECTS)
      } else {
        await loadData(project.id)
      }
    } catch (err) {
      setError(err)
    } finally {
      setLoading('')
    }
  }, [transferProject, project, loadData, isPrivate])

  const handleShowTransferProject = useCallback(() => setShowTransferProject(true), [])
  const handleCloseTransferProject = useCallback(() => setShowTransferProject(false), [])

  useEffect(() => {
    loadData(projectId)
  }, [loadData, projectId])

  useEffect(() => {
    if (project) {
      setVisibility(project.visibility)
    }
  }, [project])

  if (redirect) {
    return <Redirect to={redirect} />
  }

  return (
    <Observer>
      {() => (
        <div className={classes.root}>
          <Content>
            {loading && <Loader content={loading} backdrop />}
            <ErrorBoundary error={error}>
              {/* <Breadcrumbs
          className={classes.bcBox}
          style={{ flex: 1 }}
          aria-label="breadcrumb"
        >
          <Typography
            color="textPrimary"
            variant="body2"
            className={classes.bcLink}
          >
            <BusinessIcon className={classes.bcIcon} />
            Projects
          </Typography>
        </Breadcrumbs> */}

              <CardHeader
                // avatar={
                //   <Avatar aria-label="avatar" className={classes.avatar}>
                //     P
                //   </Avatar>
                // }
                className={classes.header}
                title={<Typography variant="h6">{project ? project.name : ''}</Typography>}
              />

              <div className={classes.content}>
                <Grid container spacing={2}>
                  {/* Left View */}
                  <Grid item xs={12} sm={8}>
                    <Panel variant="outlined">
                      <PanelHeader title="Properties" hasButtons>
                        <Button
                          className={classes.editButton}
                          size="small"
                          variant="outlined"
                          color="primary"
                          disabled={!canEdit}
                          onClick={handleShowEditProject}
                        >
                          Edit
                        </Button>
                      </PanelHeader>
                      {isPrivate && (
                        <PanelAlert type="warning">
                          This project is visible only to you. Use the visibility setting to share
                          with your team
                        </PanelAlert>
                      )}
                      {project && project.description && (
                        <PanelItem>{project.description}</PanelItem>
                      )}
                      <PanelItem>
                        <Grid container spacing={3}>
                          <Grid item xs={12} sm={6}>
                            <DisplayField
                              label={<Trans i18nKey="project.forecastYears" />}
                              margin="none"
                              fullWidth
                            >
                              {project && (
                                <Trans
                                  i18nKey="flows.pricing.years.unit"
                                  values={{ count: project.forecastYears }}
                                />
                              )}
                            </DisplayField>
                          </Grid>
                          <Grid item xs={12} sm={6}>
                            <DisplayField
                              label={<Trans i18nKey="project.startPeriod" />}
                              margin="none"
                              fullWidth
                            >
                              {project && (
                                <FormattedDate
                                  value={parseDate(project.startPeriod)}
                                  year="numeric"
                                  month="short"
                                />
                              )}
                            </DisplayField>
                          </Grid>
                          <Grid item xs={12} sm={6}>
                            <DisplayField
                              label={<Trans i18nKey="project.currency" />}
                              margin="none"
                              fullWidth
                            >
                              {project && (
                                <Trans i18nKey={`project.currencies.${project.currency}`} />
                              )}
                            </DisplayField>
                          </Grid>
                          <Grid item xs={12} sm={6}>
                            <DisplayField
                              label={<Trans i18nKey="project.fiscalStartMonth" />}
                              margin="none"
                              fullWidth
                            >
                              {project && (
                                <FormattedDate
                                  value={new Date(2000, project.fiscalStartMonth - 1, 1)}
                                  month="long"
                                />
                              )}
                            </DisplayField>
                          </Grid>
                        </Grid>
                      </PanelItem>
                      <PanelItem>
                        <Grid container spacing={2}>
                          <Grid item xs={12} sm={6}>
                            <DisplayField
                              label={<Trans i18nKey="common.labels.createdOn" />}
                              margin="none"
                              fullWidth
                            >
                              {project && project.createdAt ? (
                                <FormattedDate value={project.createdAt} format="audit-date-time" />
                              ) : (
                                '—'
                              )}
                            </DisplayField>
                          </Grid>
                          <Grid item xs={12} sm={6}>
                            <DisplayField
                              label={<Trans i18nKey="common.labels.updatedOn" />}
                              margin="none"
                              fullWidth
                            >
                              {project && project.updatedAt ? (
                                <FormattedDate value={project.updatedAt} format="audit-date-time" />
                              ) : (
                                '—'
                              )}
                            </DisplayField>
                          </Grid>
                          <Grid item xs={12} sm={6}>
                            <DisplayField
                              label={<Trans i18nKey="common.labels.version" />}
                              margin="none"
                              fullWidth
                            >
                              {(project && project.version) || 1}
                            </DisplayField>
                          </Grid>
                        </Grid>
                      </PanelItem>
                    </Panel>

                    {canDelete ? (
                      <Panel variant="outlined">
                        <PanelHeader title="Project Administration" />
                        <PanelField
                          label={<Trans i18nKey="project.archive.label" />}
                          help={
                            <Trans
                              i18nKey="project.remove.description"
                              values={{ name: project && project.name }}
                            />
                          }
                        >
                          <Button destructive color="primary" onClick={handleRemoveProject}>
                            <Trans i18nKey="project.archive.label" />
                          </Button>
                        </PanelField>
                        <PanelField
                          label={<Trans i18nKey="project.transfer.label" />}
                          help={
                            <Trans
                              i18nKey="project.transfer.description"
                              values={{ name: project && project.name }}
                            />
                          }
                        >
                          <Button destructive color="primary" onClick={handleShowTransferProject}>
                            <Trans i18nKey="project.transfer.label" />
                          </Button>
                        </PanelField>
                      </Panel>
                    ) : null}
                  </Grid>

                  {/* Right View */}
                  <Grid item xs={12} sm={4}>
                    {isOwner ? (
                      <Panel variant="outlined">
                        <PanelHeader title="Who has access?" />
                        <PanelFooter flex>
                          <VisibilitySelector
                            fullWidth
                            size="small"
                            variant="outlined"
                            component="button"
                            value={visibility}
                            onChange={handleChangeVisibility}
                            align="center"
                          />
                        </PanelFooter>
                      </Panel>
                    ) : null}
                    <Panel variant="outlined">
                      <PanelHeader title="Collaborators" />
                      <PanelItem disablePadding>
                        <MemberList
                          project={project}
                          style={{ flex: 1 }}
                          roleFilter={(m) => visibleToCollaborators || m.role.slug === ROLE_PROJECT_OWNER}
                        />
                      </PanelItem>
                      {isPrivate && (
                        <PanelFooter flex alignItems="center" className={classes.panelFooter}>
                          <LockOutlinedIcon className={classes.emptyStateIcon} />
                          Sharing disabled
                        </PanelFooter>
                      )}
                      {visibleToTeam && (
                        <PanelFooter flex alignItems="center" className={classes.panelFooter}>
                          <UsersIcon className={classes.emptyStateIcon} />
                          All team members
                        </PanelFooter>
                      )}
                      {visibleToCollaborators && (
                        <PanelFooter flex alignItems="center">
                          <Button
                            fullWidth
                            size="small"
                            variant="outlined"
                            color="primary"
                            startIcon={<AddIcon />}
                            disabled={!canAddCollaborators}
                            onClick={handleShowEditMembers}
                          >
                            Add Collaborators
                          </Button>
                        </PanelFooter>
                      )}
                    </Panel>
                    {/* <Typography variant="h6">Guests</Typography> */}
                  </Grid>
                </Grid>
              </div>
            </ErrorBoundary>
          </Content>

          <ProjectModal fullWidth />

          <EntityModal
            key={`entity-modal-${selectedItem && String(selectedItem.id)}`}
            fullWidth
            entity={selectedItem}
            onSubmit={handlePostCreateEntity}
          />

          <CreateFlowGroupDialog />

          <DuplicateFlowDialog flowId={selectedItem && selectedItem.id} />

          <FlowModal fullWidth />

          <MemberModal
            fullWidth
            maxWidth="xs"
            project={project}
            open={viewStore.isEditProjectMembersDialogShown}
          />

          <TransferProjectDialog
            open={showTransferProject}
            project={project}
            onClose={handleCloseTransferProject}
            onSubmit={handleTransferProject}
          />
        </div>
      )}
    </Observer>
  )
}

Project.propTypes = {
  profile: PropTypes.object,
  project: PropTypes.object,
  getProject: PropTypes.func.isRequired,
  selectedItem: PropTypes.object,
  match: PropTypes.object,
  updateProjectVisibility: PropTypes.func.isRequired,
  deleteProject: PropTypes.func.isRequired,
  transferProject: PropTypes.func.isRequired,
  viewStore: PropTypes.object.isRequired,
}

const mapStateToProps = stores => ({
  profile: stores.userStore.profile,
  // project: stores.projectStore.item,
  selectedItem: stores.viewStore.selected,
  updateProjectVisibility: stores.projectStore.updateVisibility,
  deleteProject: stores.projectStore.destroy,
  transferProject: stores.projectStore.transferProject,
  viewStore: stores.viewStore,
})

export default compose(
  inject(mapStateToProps),
  withProject,
)(Project)
