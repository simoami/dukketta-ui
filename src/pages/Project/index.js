import React, { useEffect, useState, useCallback } from 'react'
import PropTypes from 'prop-types'
import { inject, Observer } from 'mobx-react'
import { compose } from 'recompose'
import { FormattedMessage, FormattedDate } from 'react-intl'
import { makeStyles } from '@material-ui/core/styles'
import { parseDate } from 'core/helpers/common'
// Components
import Chip from '@material-ui/core/Chip'
import CircularProgress from '@material-ui/core/CircularProgress'
import Grid from '@material-ui/core/Grid'
import FormControlLabel from '@material-ui/core/FormControlLabel'
import Content from 'components/Content'
import Loadable from 'react-loadable'
import Switch from 'components/Switch'
import CardHeader from '@material-ui/core/CardHeader'
import Avatar from '@material-ui/core/Avatar'
import Divider from '@material-ui/core/Divider'
import Typography from '@material-ui/core/Typography'
import Tooltip from '@material-ui/core/Tooltip'
import green from '@material-ui/core/colors/green'
import AddIcon from '@material-ui/icons/Add'
import DisplayField from 'components/DisplayField'
import NotificationBar from 'components/NotificationBar'
import ErrorBoundary from 'components/ErrorBoundary'
import MemberList from './components/MemberList'

// import BusinessIcon from '@material-ui/icons/Business';

const ProjectModal = Loadable({
  loader: () =>
    import(/* webpackChunkName: "project-modal" */ 'pages/ProjectModal'),
  loading: () => null,
})

const EntityModal = Loadable({
  loader: () =>
    import(/* webpackChunkName: "entity-modal" */ 'pages/EntityModal'),
  loading: () => null,
})

const MemberModal = Loadable({
  loader: () =>
    import(/* webpackChunkName: "member-modal" */ 'components/MemberModal'),
  loading: () => null,
})

const useStyles = makeStyles(theme => ({
  root: {
    height: '100%',
    zIndex: 1,
    overflow: 'hidden',
    display: 'flex',
    alignItems: 'stretch',
    boxSizing: 'border-box',
  },
  content: theme.mixins.gutters({
    paddingTop: 25,
    paddingBottom: 25,
    // [theme.breakpoints.up('md')]: {
    //   // maxWidth: 700
    // }
  }),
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
  description: {
    margin: theme.spacing(2, 3, 0, 3),
    padding: theme.spacing(1.5, 2),
    borderTop: `1px solid ${theme.standards.colors.gray[300]}`,
    background: theme.standards.colors.gray[200], // '#f1f2f3'
  },
  blockTitle: {
    marginBottom: theme.spacing(3),
    '&:not(:first-child)': {
      marginTop: theme.spacing(3),
    },
  },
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
}))

const Description = ({ children }) => {
  const classes = useStyles()
  return (
    <>
      <Divider />
      <div className={classes.description}>{children}</div>
    </>
  )
}

const Project = ({
  match,
  project,
  busy,
  selectedItem,
  getProjectById,
  findEntities,
  updateProjectVisibility,
  viewStore,
}) => {
  const classes = useStyles()
  const { params: { projectId } } = match
  const [error, setError] = useState(null)
  const [publicStatus, setPublicStatus] = useState(false)

  const loadData = useCallback(async id => {
    try {
      await getProjectById(id)
      await findEntities(id)
    } catch (err) {
      setError(err)
    }
  }, [findEntities, getProjectById])

  const onShowEditProject = useCallback(() => {
    viewStore.setSelected(project)
    viewStore.toggleCreateProjectDialog()
  }, [project, viewStore])

  const onShowEditMembers = useCallback(() => {
    viewStore.setSelected(project)
    viewStore.toggleEditProjectMembersDialog()
  }, [project, viewStore])

  const onChangePublicStatus = useCallback((value, checked) => {
    setPublicStatus(checked)
    updateProjectVisibility({
      id: project.id,
      visible: checked,
    }).then(() => getProjectById(project.id, { force: true }))
  }, [getProjectById, project, updateProjectVisibility])

  const isOwner = !!(project && project.isOwner)

  useEffect(() => {
    loadData(projectId)
  }, [loadData, projectId])

  useEffect(() => {
    if (project) {
      setPublicStatus(project.public)
    }
  }, [project])

  return (
    <Observer>
      {() => (
        <div className={classes.root}>
          <Content>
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
                avatar={
                  <Avatar aria-label="avatar" className={classes.avatar}>
                    P
                  </Avatar>
                }
                title={
                  <Typography variant="h6">
                    {project ? project.name : ''}
                  </Typography>
                }
              />
              {project && !project.public && (
                <NotificationBar
                  disableGutters
                  variant="default"
                  effect="scale"
                  type="info"
                  message="This project is visible only to you. Use the settings below to share with your team"
                />
              )}
              {project && project.description && (
                <Description>{project.description}</Description>
              )}
              <div className={classes.content}>
                {busy && (
                  <CircularProgress
                    color="inherit"
                    className={classes.buttonProgress}
                  />
                )}

                <Grid container spacing={3}>
                  {/* Left View */}
                  <Grid item xs={12} sm={8}>
                    <Typography
                      variant="h6"
                      display="block"
                      className={classes.blockTitle}
                    >
                      Properties
                      <Chip
                        className={classes.editButton}
                        variant="outlined"
                        color="primary"
                        size="small"
                        label="Edit"
                        onClick={onShowEditProject}
                      />
                    </Typography>

                    <Grid container spacing={3}>
                      <Grid item xs={12} sm={6}>
                        <DisplayField
                          label={
                            <FormattedMessage id="project.forecastYears" />
                          }
                          margin="none"
                          fullWidth
                        >
                          {project && (
                            <FormattedMessage
                              id="flows.pricing.years.unit"
                              values={{ count: project.forecastYears }}
                            />
                          )}
                        </DisplayField>
                      </Grid>
                      <Grid item xs={12} sm={6}>
                        <DisplayField
                          label={<FormattedMessage id="project.startPeriod" />}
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
                          label={<FormattedMessage id="project.currency" />}
                          margin="none"
                          fullWidth
                        >
                          {project && (
                            <FormattedMessage
                              id={`project.currencies.${project.currency}`}
                            />
                          )}
                        </DisplayField>
                      </Grid>
                      <Grid item xs={12} sm={6}>
                        <DisplayField
                          label={
                            <FormattedMessage id="project.fiscalStartMonth" />
                          }
                          margin="none"
                          fullWidth
                        >
                          {project && (
                            <FormattedDate
                              value={
                                new Date(2000, project.fiscalStartMonth - 1, 1)
                              }
                              month="long"
                            />
                          )}
                        </DisplayField>
                      </Grid>
                    </Grid>

                    <Typography
                      variant="h6"
                      paragraph
                      className={classes.blockTitle}
                    >
                      Audit Info
                    </Typography>

                    <Grid container spacing={3}>
                      <Grid item xs={12} sm={6}>
                        <DisplayField
                          label={
                            <FormattedMessage id="common.labels.createdOn" />
                          }
                          margin="none"
                          fullWidth
                        >
                          {project && project.createdAt
                            ? (
                              <FormattedDate
                                value={project.createdAt}
                                format="audit-date-time"
                              />
                            )
                            : (
                              '—'
                            )}
                        </DisplayField>
                      </Grid>
                      <Grid item xs={12} sm={6}>
                        <DisplayField
                          label={
                            <FormattedMessage id="common.labels.updatedOn" />
                          }
                          margin="none"
                          fullWidth
                        >
                          {project && project.updatedAt
                            ? (
                              <FormattedDate
                                value={project.updatedAt}
                                format="audit-date-time"
                              />
                            )
                            : (
                              '—'
                            )}
                        </DisplayField>
                      </Grid>
                      <Grid item xs={12} sm={6}>
                        <DisplayField
                          label={
                            <FormattedMessage id="common.labels.createdBy" />
                          }
                          margin="none"
                          fullWidth
                        >
                          {project && project.createdBy
                            ? project.createdBy.name
                            : '—'}
                        </DisplayField>
                      </Grid>
                      <Grid item xs={12} sm={6}>
                        <DisplayField
                          label={
                            <FormattedMessage id="common.labels.updatedBy" />
                          }
                          margin="none"
                          fullWidth
                        >
                          {project && project.updatedBy
                            ? project.updatedBy.name
                            : '—'}
                        </DisplayField>
                      </Grid>
                      <Grid item xs={12} sm={6}>
                        <DisplayField
                          label={
                            <FormattedMessage id="common.labels.version" />
                          }
                          margin="none"
                          fullWidth
                        >
                          {(project && project.version) || 1}
                        </DisplayField>
                      </Grid>
                    </Grid>
                  </Grid>

                  {/* Right View */}
                  <Grid item xs={12} sm={4}>
                    {isOwner && (
                      <>
                        <Typography variant="h6">Sharing</Typography>

                        <FormControlLabel
                          className={classes.shareSwitch}
                          control={
                            <Switch
                              tooltip={
                                publicStatus
                                  ? 'Make this project private'
                                  : 'Make this project visible to collaborators'
                              }
                              checked={publicStatus}
                              onChange={onChangePublicStatus}
                            />
                          }
                          label="Project is visible to others"
                        />
                      </>
                    )}

                    <div className={classes.sectionHeader}>
                      <Typography className={classes.sectionTitle}>
                        Collaborators
                      </Typography>
                      <Tooltip placement="top" title={project && project.public ? 'Add more collaborators' : 'Make the project public to add contributers'}>
                        <Chip
                          className={classes.editButton}
                          variant="outlined"
                          color="primary"
                          size="small"
                          label={<AddIcon />}
                          disabled={project ? !project.public : true}
                          onClick={onShowEditMembers}
                        />
                      </Tooltip>
                    </div>
                    <MemberList project={project} />
                    {/* <Typography variant="h6">Guests</Typography> */}
                  </Grid>
                </Grid>
              </div>
            </ErrorBoundary>
          </Content>

          <ProjectModal
            fullWidth
            project={project}
            open={viewStore.isCreateProjectDialogShown}
            onClose={() => viewStore.toggleCreateProjectDialog()}
          />

          <EntityModal
            key={`entity-modal-${selectedItem && String(selectedItem.id)}`}
            fullWidth
            entity={selectedItem}
            projectId={projectId}
          />

          <MemberModal
            fullWidth
            maxWidth="xs"
            project={project}
            open={viewStore.isEditProjectMembersDialogShown}
          />
        </div>
      )}
    </Observer>
  )
}

Project.propTypes = {
  busy: PropTypes.bool,
  project: PropTypes.object,
  selectedItem: PropTypes.object,
  match: PropTypes.object,
  getProjectById: PropTypes.func.isRequired,
  updateProjectVisibility: PropTypes.func.isRequired,
  findEntities: PropTypes.func.isRequired,
  viewStore: PropTypes.object.isRequired,
}

const mapStateToProps = stores => ({
  busy: stores.projectStore.busy,
  project: stores.projectStore.item,
  selectedItem: stores.viewStore.selected,
  getProjectById: stores.projectStore.getById,
  updateProjectVisibility: stores.projectStore.updateVisibility,
  findEntities: stores.entityStore.getAllByProjectId,
  viewStore: stores.viewStore,
})

export default compose(inject(mapStateToProps))(Project)
