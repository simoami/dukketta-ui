import React, { Component }   from 'react';
import PropTypes              from 'prop-types';
import { withStyles }         from 'material-ui/styles';
import Fade                   from 'material-ui/transitions/Fade';
import { Link } from 'react-router-dom';

// Components
import Divider                from 'material-ui/Divider';
import Menu, { MenuItem }     from 'material-ui/Menu';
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
  Business as BusinessIcon,
  Equalizer as ReportIcon,
  Edit as EditIcon,
  Delete as DeleteIcon
}                             from 'material-ui-icons';
import EntityIcon             from './icon-entity.png';

/* component styles */
import { styles } from './styles.scss';


const styles1 = theme => ({
  snackbar: {
    margin: 50 + theme.spacing.unit
  },
  snackbarContent: {
    background: '#00a2d3'
  },
  leftIcon: {
    marginRight: theme.spacing.unit
  },
  rightIcon: {
    marginLeft: theme.spacing.unit
  },
  pageCardHeader: {
    margin: 0
  },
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

  state = {
    snackbarOpen: false,
    projectOptionsAnchorEl: null,
    entityOptionsAnchorEl: null
  };

  handleSnackbarClose = (event, reason) => {

    if (reason === 'clickaway') {
      return;
    }
    this.setState({ open: false });
  };

  handleAddEntity = project => () => {

    console.log('Add new entity to project:', project)
  };

  handleProjectOptionsClick = project => event => {

    console.log('Showing options for project:', project.name);
    this.setState({ projectOptionsAnchorEl: event.currentTarget });
  };

  handleEntityOptionsClick = (project, entity) => (event) => {

    console.log('Showing options for entity:', project.name, entity.name);
    this.setState({ entityOptionsAnchorEl: event.currentTarget });
  };

  handleOptionsClose = () => {

    this.setState({ projectOptionsAnchorEl: null, entityOptionsAnchorEl: null });
  };

  handleDeleteProject = (item) => {
    const { onShowDelete, onCancelDelete, onConfirmDeleteProject } = this.props;
    this.handleOptionsClose();
    onShowDelete({
      id: item.id,
      title: `Delete '${item.name}'?`,
      subheading: 'Are you sure you want to delete this item?',
      onConfirm: () => onConfirmDeleteProject(item),
      onClose: () => onCancelDelete(item)
    });
  };

  handleDeleteEntity = (item) => {
    const { onShowDelete, onCancelDelete, onConfirmDeleteEntity } = this.props;
    this.handleOptionsClose();
    onShowDelete({
      id: item.id,
      title: `Delete '${item.name}'?`,
      subheading: 'Are you sure you want to delete this item?',
      onConfirm: () => onConfirmDeleteEntity(item),
      onClose: () => onCancelDelete(item)
    });
  };

  render() {

    const { classes, project } = this.props;

    const {
      projectOptionsAnchorEl,
      entityOptionsAnchorEl
    } = this.state;

    return (
      <div className={[styles].join(' ')}>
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
              onClick={this.handleProjectOptionsClick(project)}
            ><MoreVertIcon/></IconButton>
            <Menu
              anchorEl={projectOptionsAnchorEl}
              open={Boolean(projectOptionsAnchorEl)}
              anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
              getContentAnchorEl={null}
              transformOrigin={{ horizontal: 'right', vertical: 'top' }}
              transition={Fade}
              onClose={this.handleOptionsClose}
            >
              <MenuItem onClick={this.handleOptionsClose}><EditIcon className={classes.leftIcon}/>Edit</MenuItem>
              <MenuItem onClick={this.handleOptionsClose}><ReportIcon className={classes.leftIcon}/>View Report</MenuItem>
              <Divider/>
              <MenuItem onClick={() => this.handleDeleteProject(project)}><DeleteIcon className={classes.leftIcon}/>Delete</MenuItem>
            </Menu>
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
                      onClick={this.handleEntityOptionsClick(project, entity)}
                    ><MoreVertIcon/></IconButton>
                    <Menu
                      anchorEl={entityOptionsAnchorEl}
                      open={Boolean(entityOptionsAnchorEl)}
                      anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
                      getContentAnchorEl={null}
                      transformOrigin={{ horizontal: 'right', vertical: 'top' }}
                      transition={Fade}
                      onClose={this.handleOptionsClose}
                    >
                      <MenuItem onClick={this.handleOptionsClose}><ReportIcon className={classes.leftIcon}/>View Report</MenuItem>
                      <Divider/>
                      <MenuItem onClick={() => this.handleDeleteEntity(entity)}><DeleteIcon className={classes.leftIcon}/>Delete</MenuItem>
                    </Menu>
                  </ListItemSecondaryAction>
                </ListItem>
              ))}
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
  onShowDelete: PropTypes.func.isRequired,
  onCancelDelete: PropTypes.func.isRequired,
  onConfirmDeleteProject: PropTypes.func.isRequired,
  onConfirmDeleteEntity: PropTypes.func.isRequired
};

export default withStyles(styles1)(ProjectCard);
