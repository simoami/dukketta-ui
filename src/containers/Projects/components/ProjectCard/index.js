import React, { Component }     from 'react';
import PropTypes                from 'prop-types';
import { withStyles }           from '@material-ui/core/styles';
import { Link }                 from 'react-router-dom';
import { inject, observer }     from 'mobx-react';

// Components
import IconButton               from '@material-ui/core/IconButton';
import Card                     from '@material-ui/core/Card';
import CardHeader               from '@material-ui/core/CardHeader';
import CardContent              from '@material-ui/core/CardContent';
import List                     from '@material-ui/core/List';
import ListItem                 from '@material-ui/core/ListItem';
import ListItemAvatar             from '@material-ui/core/ListItemAvatar';
import ListItemSecondaryAction  from '@material-ui/core/ListItemSecondaryAction';
import ListItemText             from '@material-ui/core/ListItemText';
import ListSubheader            from '@material-ui/core/ListSubheader';
import Typography               from '@material-ui/core/Typography';
import MoreVertIcon             from '@material-ui/icons/MoreVert';
import BusinessIcon             from '@material-ui/icons/Business';
import EntityIcon               from './icon-entity.png';
import Avatar                   from '@material-ui/core/Avatar';
import green                    from '@material-ui/core/colors/green';
import ShortcutIcon             from '@material-ui/icons/CallMade';

/* component styles */
import { styles } from './styles.scss';


const styles1 = theme => ({
  cardContent: {
    padding: 0,
    '&:last-child': {
      paddingBottom: theme.spacing.unit
    }
  },
  listItem: {
    padding: '0 24px 0 8px'
  },
  optionsAction: {
    right: '1em'
  },
  avatar: {
    backgroundColor: green[400]
  },
  icon: {
    width: '90%',
    height: '90%'
  }
});

@inject('viewStore', 'projectStore', 'entityStore') @observer
class ProjectCard extends Component {
  constructor(props) {
    super(props);
  }

  onShowProjectMenu = project => event => {

    this.props.viewStore.setSelected(project);
    this.props.viewStore.toggleProjectContextMenu(event.currentTarget)
  };

  onShowEntityMenu = entity => event => {

    this.props.viewStore.setSelected(entity);
    this.props.viewStore.toggleEntityContextMenu(event.currentTarget)
  };

  onShowCreateEntity = (project) => {

    // we send an empty object with current project as prop, to simulate new entity object
    this.props.viewStore.setSelected({ projectId: project.id });
    this.props.viewStore.toggleCreateEntityDialog();
  };


  render() {

    const { classes, project } = this.props;

    return (
      <div className={styles}>
        <Card className="card" key={project.id}>
          <CardHeader
            disableTypography
            avatar={
              <BusinessIcon aria-label="Project" className="icon"/>
            }
            action={
              <div className="options">
                <IconButton
                  color="inherit"
                  aria-label="Open"
                  component={Link}
                  to={`/projects/${project && project.id}`}
                ><ShortcutIcon /></IconButton>
                <IconButton
                  color="inherit"
                  aria-label="Options"
                  aria-owns={open ? 'menu-appbar' : null}
                  aria-haspopup="true"
                  onClick={(e) => this.onShowProjectMenu(project)(e)}
                ><MoreVertIcon viewBox="-2 -2 28 28"/></IconButton>
              </div>
            }
            title={<Typography variant="h6">{project.name}</Typography>}
            subheader={<Typography variant="body2" color="textSecondary">{project.description}</Typography>}
          />
          <CardContent className={classes.cardContent}>
            <div className="row-details">
              <List subheader={<ListSubheader className="subheader">Entities</ListSubheader>}>
                {(project.entities || []).map(entity => (
                  <ListItem
                    key={entity.id}
                    button
                    className="entity"
                    component={Link}
                    to={`/entities/${entity.id}`}
                  >
                    <ListItemAvatar className="icon">
                      <Avatar aria-label="Project" className={classes.avatar}>
                        <img src={EntityIcon} className={classes.icon}/>
                      </Avatar>
                    </ListItemAvatar>
                    <ListItemText
                      className={classes.listItem}
                      primary={entity.name}
                      secondary={entity.description || null}
                    />
                    <ListItemSecondaryAction className={classes.optionsAction}>
                      <IconButton
                        aria-label="Options"
                        aria-owns={open ? 'menu-appbar' : null}
                        aria-haspopup="true"
                        onClick={(e) => this.onShowEntityMenu(entity)(e)}
                      ><MoreVertIcon viewBox="-2 -2 28 28"/></IconButton>

                    </ListItemSecondaryAction>
                  </ListItem>
                ))}
                { project.entities.length === 0 && (
                  <ListItem
                    dense
                    className="entity"
                  >
                    <ListItemText
                      secondary={'No entities to display'}
                    />
                  </ListItem>
                )}
              </List>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }
}

ProjectCard.propTypes = {
  classes: PropTypes.object.isRequired,
  project: PropTypes.object.isRequired
};

export default withStyles(styles1)(ProjectCard);
