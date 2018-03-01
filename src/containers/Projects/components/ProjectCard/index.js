import React, { Component }   from 'react';
import PropTypes              from 'prop-types';
import { withStyles }         from 'material-ui/styles';
import { Link } from 'react-router-dom';

// Components
import Button                 from 'material-ui/Button';
import IconButton             from 'material-ui/IconButton';
import Card, {
  CardHeader,
  CardContent
}                             from 'material-ui/Card';
import List, {
  ListItem,
  ListItemIcon,
  ListItemSecondaryAction,
  ListItemText,
  ListSubheader
}                             from 'material-ui/List';
import {
  MoreVert as MoreVertIcon,
  Business as BusinessIcon
}                             from 'material-ui-icons';
import EntityIcon             from './icon-entity.png';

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
  }
});

class ProjectCard extends Component {
  constructor(props) {
    super(props);
  }

  handleSnackbarClose = (event, reason) => {

    if (reason === 'clickaway') {
      return;
    }
    this.setState({ open: false });
  };

  handleAddEntity = project => () => {

    console.log('Add new entity to project:', project)
  };

  render() {

    const { classes, project, onShowProjectMenu, onShowEntityMenu } = this.props;

    return (
      <div className={styles}>
        <Card className="card" key={project.id}>
          <CardHeader
          avatar={
          <BusinessIcon aria-label="Project" className="icon"/>
        }
          action={
          <div className="options">
            <Button
              size="small"
              color="inherit"
              onClick={this.handleAddEntity(project)}
            >Add Entity</Button>
            <IconButton
              color="inherit"
              aria-label="Options"
              aria-owns={open ? 'menu-appbar' : null}
              aria-haspopup="true"
              onClick={(e) => onShowProjectMenu(project)(e)}
            ><MoreVertIcon/></IconButton>

          </div>
        }
          title={project.name}
          subheader={project.description}
          />
          <CardContent className={classes.cardContent}>
            <div className="row-details">
              <List subheader={<ListSubheader className="subheader">Entities</ListSubheader>}>
              {project.entities.map(entity => (
                <ListItem
                  key={entity.id}
                  dense
                  button
                  className="entity"
                  component={Link}
                  to={`/projects/${project.id}/entity/${entity.id}`}
                >
                  <ListItemIcon className="icon">
                    <img src={EntityIcon}/>
                  </ListItemIcon>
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
                      onClick={(e) => onShowEntityMenu(entity)(e)}
                    ><MoreVertIcon/></IconButton>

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
  project: PropTypes.object.isRequired,
  onShowProjectMenu: PropTypes.func.isRequired,
  onShowEntityMenu: PropTypes.func.isRequired,
  onDeleteProject: PropTypes.func.isRequired,
  onDeleteEntity: PropTypes.func.isRequired
};

export default withStyles(styles1)(ProjectCard);
