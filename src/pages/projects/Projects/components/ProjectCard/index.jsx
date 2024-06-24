    import React, { useCallback } from 'react'
    import PropTypes from 'prop-types'
    import { makeStyles } from '@material-ui/core/styles'
    import { Link } from 'react-router-dom'
    import { inject, Observer } from 'mobx-react'
    // Components
    import IconButton from '@material-ui/core/IconButton'
    import CardHeader from '@material-ui/core/CardHeader'
    import CardContent from '@material-ui/core/CardContent'
    import List from '@material-ui/core/List'
    import ListItem from '@material-ui/core/ListItem'
    import ListItemAvatar from '@material-ui/core/ListItemAvatar'
    // import ListItemSecondaryAction from '@material-ui/core/ListItemSecondaryAction'
    import ListItemText from '@material-ui/core/ListItemText'
    import ListSubheader from '@material-ui/core/ListSubheader'
    import Typography from '@material-ui/core/Typography'
    import Tooltip from '@material-ui/core/Tooltip'
    import MoreVertIcon from '@material-ui/icons/MoreVert'
    import BusinessIcon from '@material-ui/icons/Business'
    import Avatar from '@material-ui/core/Avatar'
    import ShortcutIcon from '@material-ui/icons/CallMade'
    import VisibilityOffIcon from '@material-ui/icons/VisibilityOff'
    import { Panel } from '@/components/Panel'
    import EntityIcon from './icon-entity.png'
    import compose from '@shopify/react-compose'

    const useStyles = makeStyles((theme) => ({
      root: {
        height: '100%',
      },
      projectIcon: {
        width: 24,
        height: 24,
        color: theme.standards.colors.gray[600],
      },
      visibilityIcon: {
        opacity: 0.6,
        marginLeft: theme.spacing(2),
      },
      cardOptions: {
        color: theme.standards.colors.gray[600],
        '& > *': {
          marginLeft: theme.spacing(1),
        },
      },
      cardContent: {
        padding: 0,
        '&:last-child': {
          paddingBottom: theme.spacing(1),
        },
      },
      rowSubheader: {
        lineHeight: '2.4em',
        padding: 0,
        borderBottom: '1px solid rgba(0,0,0,0.1)',
        margin: theme.spacing(0, 2, 1, 2),
        fontWeight: 400,
        fontSize: '0.75rem',
      },
      listItem: {
        padding: '0 24px 0 8px',
      },
      optionsAction: {
        right: '1em',
      },
      avatar: {
        backgroundColor: theme.palette.secondary.light,
      },
      icon: {
        width: '70%',
        height: '70%',
      },
    }))

    const ProjectCard = ({ project, viewStore }) => {
      const classes = useStyles()
      const onShowProjectMenu = useCallback(
        (project) => (event) => {
          viewStore.setSelected(project)
          viewStore.toggleProjectContextMenu(event.currentTarget)
        },
        [viewStore],
      )

      // const onShowEntityMenu = entity => event => {
      //   viewStore.setSelected(entity)
      //   viewStore.toggleEntityContextMenu(event.currentTarget)
      // }

      return (
        <Observer>
          {() => (
            <Panel variant="outlined" noSpacing className={classes.root}>
              <CardHeader
                disableTypography
                avatar={<BusinessIcon aria-label="Project" className={classes.projectIcon} />}
                action={
                  <div className={classes.cardOptions}>
                    <IconButton
                      color="inherit"
                      aria-label="Open"
                      component={Link}
                      to={`/projects/${project && project.id}`}
                    >
                      <ShortcutIcon />
                    </IconButton>
                    <IconButton
                      color="inherit"
                      aria-label="Options"
                      aria-owns={open ? 'menu-appbar' : null}
                      aria-haspopup="true"
                      onClick={(e) => onShowProjectMenu(project)(e)}
                    >
                      <MoreVertIcon viewBox="-2 -2 28 28" />
                    </IconButton>
                  </div>
                }
                title={
                  <Typography variant="h6">
                    {project.name}
                    {project.visibility === 'private' && (
                      <Tooltip title="This project is private">
                        <VisibilityOffIcon className={classes.visibilityIcon} />
                      </Tooltip>
                    )}
                  </Typography>
                }
                subheader={
                  <Typography variant="body2" color="textSecondary">
                    {project.description}
                  </Typography>
                }
              />
              <CardContent className={classes.cardContent}>
                <List
                  subheader={<ListSubheader className={classes.rowSubheader}>Entities</ListSubheader>}
                >
                  {(project.entities || []).map((entity) => (
                    <ListItem key={entity.id} className="entity" button>
                      <ListItemAvatar>
                        <Avatar aria-label="Project" className={classes.avatar}>
                          <img src={EntityIcon} className={classes.icon} />
                        </Avatar>
                      </ListItemAvatar>
                      <ListItemText
                        className={classes.listItem}
                        primary={<Typography variant="body2">{entity.name}</Typography>}
                        secondary={entity.description || null}
                      />
                      {/* <ListItemSecondaryAction className={classes.optionsAction}>
                        <IconButton
                          aria-label="Options"
                          aria-owns={open ? 'menu-appbar' : null}
                          aria-haspopup="true"
                          onClick={e => onShowEntityMenu(entity)(e)}
                        >
                          <MoreVertIcon viewBox="-2 -2 28 28" />
                        </IconButton>
                      </ListItemSecondaryAction> */}
                    </ListItem>
                  ))}
                  {project.entities.length === 0 && (
                    <ListItem dense className="entity">
                      <ListItemText secondary="This project is empty" />
                    </ListItem>
                  )}
                </List>
              </CardContent>
            </Panel>
          )}
        </Observer>
      )
    }

    ProjectCard.propTypes = {
      project: PropTypes.object.isRequired,
      viewStore: PropTypes.object.isRequired,
    }

    export default compose(inject('viewStore'))(ProjectCard)
