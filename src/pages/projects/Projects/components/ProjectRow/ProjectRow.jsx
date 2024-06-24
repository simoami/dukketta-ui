import React, { useCallback } from 'react'
import PropTypes from 'prop-types'
import { Link } from 'react-router-dom'
import { Observer, inject } from 'mobx-react'
import compose from '@shopify/react-compose'
import cn from 'classnames'
import { useToggle } from 'react-use'
import { Trans } from 'react-i18next'
import { FiChevronDown as ExpandMoreIcon, FiArrowUpRight as LinkIcon } from 'react-icons/fi'
import { RiFolderChartLine as ReportIcon } from 'react-icons/ri'
import {
  makeStyles,
  Typography,
  IconButton,
  Collapse,
  ButtonBase,
  Divider,
  withStyles,
  Grid,
  Tooltip,
  Box,
} from '@material-ui/core'
import MoreVertIcon from '@material-ui/icons/MoreVert'
import { Panel } from '@/components/Panel'
import Badge from '@/components/Badge'
import Avatar from '@/components/Avatar'
import AvatarGroup from '@/components/AvatarGroup'
import { formatDate } from '@/core/helpers/common'
import { ProjectTree } from '@/pages/projects/components/ProjectTree'
import EmptyInboxImage from '@/components/SvgIcons/EmptyStates/EmptyInbox'
import EmptyState from '@/components/EmptyState'
import { useProfile } from '@/core/api/users'

const VISIBILITY_PRIVATE = 'private'
const VISIBILITY_TEAM = 'team'
const VISIBILITY_COLLABORATORS = 'collaborators'

function getOwner(project) {
  return project.projectMemberships.find((member) => member.isOwner)?.user
}

const AuditInfo = withStyles((theme) => ({
  properties: {
    padding: theme.spacing(1.5, 2, 1.5, 3),
  },
  label: {
    ...theme.typography.overline,
  },
  flowStat: {
    display: 'flex',
    justifyContent: 'space-between',
    padding: theme.spacing(0.5, 0),
  },
  avatarRow: {
    display: 'flex',
    alignItems: 'center',
    '& > *:first-child': {
      marginRight: theme.spacing(0.5),
    },
  },
}))(function AuditInfo({ classes, project, owner, isOwner }) {
  const name = owner?.name || owner?.title || '?'
  return (
    <div className={classes.properties}>
      <Grid container spacing={2}>
        <Grid item xs={12}>
          <div className={classes.label}>Owner</div>
          {owner ? (
            <div className={classes.avatarRow}>
              <Avatar name={name} src={owner?.profilePicture} size="small" />
              {name}
              {isOwner ? <Badge priority="neutral" text="YOU" marginLeft /> : null}
            </div>
          ) : (
            <Badge priority="warning" square text="No Owner" />
          )}
        </Grid>
        <Grid item xs={12}>
          <div className={classes.label}>Created</div>
          {formatDate(project.createdAt, 'MM-dd-yyyy') || '—'}
        </Grid>
        <Grid item xs={12}>
          <div className={classes.label}>Last Updated</div>
          {formatDate(project.updatedAt, 'MM-dd-yyyy') || '—'}
        </Grid>
      </Grid>
    </div>
  )
})

const FlowStats = withStyles((theme) => ({
  properties: {
    padding: theme.spacing(1.5, 2, 1.5, 3),
    display: 'flex',
    flexDirection: 'column',
    width: '100%',
  },
  label: {
    ...theme.typography.overline,
  },
  flowStat: {
    display: 'flex',
    justifyContent: 'space-between',
    padding: theme.spacing(0.5, 0),
  },
  noFlows: {
    flex: 1,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
}))(function FlowStats({ classes, stats, count }) {
  return (
    <div className={classes.properties}>
      <div className={classes.label}>Flow Stats</div>
      {count > 0 ? (
        <>
          {stats?.inflow > 0 ? (
            <div className={classes.flowStat}>
              <span>Income</span>
              <Badge priority="neutral" square text={String(stats?.inflow)} />
            </div>
          ) : null}
          {stats?.outflow > 0 ? (
            <div className={classes.flowStat}>
              <span>Expense</span>
              <Badge priority="neutral" square text={String(stats?.outflow)} />
            </div>
          ) : null}
          {stats?.loan > 0 ? (
            <div className={classes.flowStat}>
              <span>Loan</span>
              <Badge priority="neutral" square text={String(stats?.loan)} />
            </div>
          ) : null}
        </>
      ) : (
        <div className={classes.noFlows}>
          <Badge priority="neutral" square text="No Flows" />
        </div>
      )}
    </div>
  )
})

const ProjectExpandedView = withStyles((theme) => ({
  structure: {
    padding: theme.spacing(1.5, 1, 1.5, 3),
  },
  treeView: {
    paddingBottom: theme.spacing(1.5),
  },
  emptyTree: {
    margin: theme.spacing(-4, 0),
  },
  properties: {
    padding: theme.spacing(1.5, 1, 1.5, 3),
  },
  label: {
    ...theme.typography.overline,
  },
  rightBlock: {
    display: 'flex',
    borderTop: `1px solid ${theme.palette.divider}`,
    [theme.breakpoints.up('sm')]: {
      flexDirection: 'column',
      borderTop: 'none',
      borderLeft: `1px solid ${theme.palette.divider}`,
    },
    [theme.breakpoints.up('md')]: {
      flexDirection: 'row',
    },
  },
  innerBlock1: {
    flex: 1,
  },
  innerBlock2: {
    flex: 1,
    display: 'flex',
    alignItems: 'stretch',
    borderLeft: `1px solid ${theme.palette.divider}`,
    [theme.breakpoints.up('sm')]: {
      borderTop: `1px solid ${theme.palette.divider}`,
      borderLeft: 'none',
    },
    [theme.breakpoints.up('md')]: {
      borderTop: 'none',
      borderLeft: `1px solid ${theme.palette.divider}`,
    },
  },
}))(function ProjectExpandedView({ classes, profile, project, ...props }) {
  const owner = getOwner(project)
  const isOwner = profile?.id === owner?.id
  const entities = project.entities || []
  const hasEntities = entities.length > 0
  const { flowStats, flowCount } = project.stats || {}

  const emptyStateProps = {
    description: <Typography variant="caption">This project is empty.</Typography>,
    size: 'narrow',
    image: <EmptyInboxImage />,
    imageWidth: 80,
    imageHeight: 80,
  }

  return (
    <Grid container {...props}>
      <Grid item xs={12} sm={6}>
        <div className={classes.structure}>
          <div className={classes.label}>Structure</div>
        </div>
        {hasEntities ? (
          <div className={classes.treeView}>
            <ProjectTree project={project} expandMultiple />
          </div>
        ) : (
          <div className={classes.emptyTree}>
            <EmptyState {...emptyStateProps} />
          </div>
        )}
      </Grid>
      <Grid item xs={12} sm={6} className={classes.rightBlock}>
        <div xs={6} sm={12} md={6} className={classes.innerBlock1}>
          <AuditInfo project={project} owner={owner} isOwner={isOwner} />
        </div>
        <div xs={6} sm={12} md={6} className={classes.innerBlock2}>
          <FlowStats stats={flowStats} count={flowCount} />
        </div>
      </Grid>
    </Grid>
  )
})

const useStyles = makeStyles((theme) => ({
  root: {
    // height: '100%',
    outline: 0,
    boxShadow: 'none',
    marginBottom: theme.spacing(1.5),
    overflow: 'hidden',
    transition: theme.transitions.create('border-color', {
      easing: theme.transitions.easing.cinematic,
      duration: theme.transitions.duration.short,
    }),
    '&:hover,&:focus': {
      borderColor: theme.palette.grey[400],
      '& $linkIcon': {
        opacity: 1,
      },
    },
  },
  row: {
    display: 'flex',
    alignItems: 'center',
    width: '100%',
    textAlign: 'left',
    minHeight: 70,
  },
  cell: {
    padding: theme.spacing(1),
    '&:last-child': {
      paddingRight: theme.spacing(2),
    },
    '&:first-child': {
      paddingLeft: theme.spacing(3),
    },
  },
  nameColumn: {
    flex: 2,
  },
  shareColumn: {
    minWidth: 120,
    [theme.breakpoints.down('xs')]: {
      display: 'none',
    },
  },
  forecastColumn: {
    textAlign: 'center',
    minWidth: 100,
    [theme.breakpoints.down('xs')]: {
      display: 'none',
    },
  },
  valueColumn: {
    // flex: 1,
    minWidth: 100,
  },
  actionsColumn: {
    width: 120,
    textAlign: 'right',
  },
  link: {
    '&:hover,&:focus': {
      textDecoration: 'underline',
    },
  },
  linkIcon: {
    opacity: 0,
    color: theme.palette.text.secondary,
    marginLeft: theme.spacing(0.5),
  },
  description: {
    padding: theme.spacing(1, 1.5),
    backgroundColor: theme.palette.background.default,
    margin: theme.spacing(0, 2),
    border: `1px solid ${theme.palette.divider}`,
    borderRadius: theme.shape.borderRadius,
  },
  icon: {
    width: 18,
    height: 18,
  },
  toggleButton: {
    marginLeft: theme.spacing(1.5),
    marginRight: theme.spacing(0.5),
    background: theme.palette.grey[100],
    '&:hover': {
      background: theme.palette.grey[200],
    },
  },
  twisty: {
    width: 18,
    height: 18,
    transition: theme.transitions.create('transform', {
      easing: theme.transitions.easing.cinematic,
      duration: theme.transitions.duration.complex,
    }),
  },
  twistyExpanded: {
    transform: 'rotateX(180deg)',
  },
  detailSection: {
    // backgroundColor: theme.palette.background.default,
  },
}))

const ProjectRow = ({ project, viewStore }) => {
  const classes = useStyles()
  const [collapsed, toggleCollapsed] = useToggle(true)
  const { data: profile } = useProfile()

  const isPrivate = project.visibility === VISIBILITY_PRIVATE
  const allTeam = project.visibility === VISIBILITY_TEAM
  const collaboratorsOnly = project.visibility === VISIBILITY_COLLABORATORS
  const collaborators = project.projectMemberships || []
  const handleToggleProjectMenu = useCallback(
    (event) => {
      event.stopPropagation()
      viewStore.setSelected(project)
      viewStore.toggleProjectContextMenu(event.currentTarget)
    },
    [project, viewStore],
  )

  const getExtraAvatar = useCallback(
    (props, extras) => <Avatar size="small" color="default" name={`+ ${extras}`} {...props} />,
    [],
  )

  return (
    <Observer>
      {() => (
        <Panel variant="outlined" noSpacing className={classes.root}>
          <Box tabIndex="0" onClick={toggleCollapsed} className={classes.row}>
            <div className={cn(classes.cell, classes.nameColumn)}>
              <ButtonBase className={classes.link} component={Link} to={`projects/${project?.id}`}>
                <Typography variant="subtitle1">{project.name}</Typography>
                <LinkIcon className={classes.linkIcon} />
              </ButtonBase>
              {/* <GoToProjectButton
                className={classes.gotoProjectButton}
                to={`/projects/${project?.id}`}
              /> */}
            </div>
            <div className={cn(classes.cell, classes.shareColumn)}>
              {isPrivate ? <Badge priority="strong" square caps text="Private" /> : null}
              {allTeam ? <Badge priority="highlight" square caps text="Team Members" /> : null}
              {collaboratorsOnly ? (
                <AvatarGroup max={4} getExtraAvatar={getExtraAvatar}>
                  {collaborators.map((collaborator) => (
                    <Avatar
                      key={collaborator.id}
                      size="small"
                      color="light"
                      name={collaborator.user.name || collaborator.user.title || '?'}
                      src={collaborator.user.profilePicture}
                    />
                  ))}
                </AvatarGroup>
              ) : null}
            </div>
            <div className={cn(classes.cell, classes.forecastColumn)}>
              <Trans
                i18nKey="flows.pricing.years.short"
                values={{ count: project.forecastYears }}
              />
            </div>
            <div className={cn(classes.cell, classes.actionsColumn)}>
              <Tooltip title="Go to Reports">
                <IconButton component={Link} to={`projects/${project?.id}/reports`}>
                  <ReportIcon className={classes.icon} />
                </IconButton>
              </Tooltip>
              <IconButton onClick={handleToggleProjectMenu}>
                <MoreVertIcon />
              </IconButton>
              <IconButton disabled>
                <ExpandMoreIcon
                  className={cn(classes.twisty, { [classes.twistyExpanded]: !collapsed })}
                />
              </IconButton>
            </div>
          </Box>
          <Collapse in={!collapsed} timeout="auto" unmountOnExit>
            <div className={classes.detailSection}>
              {project.description ? (
                <div className={classes.description}>{project.description}</div>
              ) : (
                <Divider />
              )}
              <ProjectExpandedView project={project} profile={profile} />
            </div>
          </Collapse>
        </Panel>
      )}
    </Observer>
  )
}

ProjectRow.propTypes = {
  project: PropTypes.object.isRequired,
  viewStore: PropTypes.object.isRequired,
}

const mapStateToProps = (stores) => ({
  viewStore: stores.viewStore,
})
export default compose(inject(mapStateToProps))(ProjectRow)
