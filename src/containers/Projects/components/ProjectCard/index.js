import React, { Component }   from 'react';
import PropTypes              from 'prop-types';
import {connect}              from 'react-redux';
import { withStyles }         from 'material-ui/styles';
import Fade                   from 'material-ui/transitions/Fade';
import { projectActions }     from 'core/actions';

// Components
import Divider                from 'material-ui/Divider';
import Menu, { MenuItem }     from 'material-ui/Menu';
import Dialog, { 
  DialogActions, 
  DialogTitle
}                             from 'material-ui/Dialog';
import Button                 from 'material-ui/Button';
import CloseIcon              from 'material-ui-icons/Close';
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
  snackbar: {
    margin: 50 + theme.spacing.unit
  },
  snackbarContent: {
    background: '#00a2d3'
  },
  leftIcon: {
    marginRight: theme.spacing.unit / 2
  },
  rightIcon: {
    marginLeft: theme.spacing.unit / 2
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
    entityOptionsAnchorEl: null,
    isOpenEntityDialog: false
  };

  handleSnackbarClose = (event, reason) => {

    if (reason === 'clickaway') {
      return;
    }
    this.setState({ open: false });
  };

  handleEntityClick = value => () => {

    console.log('Open Entity: ', value);
  };

  handleAddEntity = project => () => {

    console.log('Add new entity to project:', project);
    this.handleOpenEntityDialog()
  };
  handleOpenEntityDialog = () => {
    this.setState({isOpenEntityDialog: true});
  }
  handleCancelEntityDialog = () => {
    
    this.setState({isOpenEntityDialog: false});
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

  handleDeleteProject = () => {
    const { project } = this.props;
    this.handleOptionsClose();
    this.props.dispatch(projectActions.deleteOpenPrompt(project));
  };

  render() {

    const { classes, project } = this.props;

    const {
      projectOptionsAnchorEl,
      entityOptionsAnchorEl,
      isOpenEntityDialog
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
            <Dialog 
              open={isOpenEntityDialog}
              modal = {true}
              aria-labelledby="add-entity-dialog"
              autoDetectWindowHeight={true}
              contentStyle= {{width: '100%', maxWidth: '70vw'}}>
              <DialogTitle>
                Add New Entity
                <IconButton 
                  color="inherit" 
                  onClick={this.handleCancelEntityDialog} 
                  aria-label="Close"
                  iconClassName="muidocs-icon-custom-github"
                  style={{float: 'right'}}
                  >
                  <CloseIcon/>
                </IconButton>
              </DialogTitle>
                  <ListItem
                    key={0}
                    dense
                    button
                    className="entity"
                    onClick={this.handleEntityClick(0)}
                  >
                    <ListItemIcon className="icon">
                      <img src={EntityIcon}/>
                    </ListItemIcon>
                    <ListItemText
                      className={classes.listItem}
                      primary={project.entities[0].name}
                      secondary={project.entities[0].description || null}
                    />

                  </ListItem>
              <DialogActions>
                <Button 
                  color="primary"
                  onClick={() => this.handleCancelEntityDialog()}>
                  Cancel</Button>
                <Button
                  raised
                  color="primary"
                  onClick={() => this.handleAddEntity() }
                >
                  Create</Button>
              </DialogActions>
            </Dialog>
            <IconButton
              color="inherit"
              aria-label="Options"
              aria-owns={open ? 'menu-appbar' : null}
              aria-haspopup="true"
              onClick={this.handleProjectOptionsClick(project)}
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
                  onClick={this.handleEntityClick(entity.id)}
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
                  </ListItemSecondaryAction>
                </ListItem>
              ))}
              </List>
            </div>
          </CardContent>
        </Card>
        <Menu
          anchorEl={projectOptionsAnchorEl}
          open={Boolean(projectOptionsAnchorEl)}
          onClose={this.handleOptionsClose}
          anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
          getContentAnchorEl={null}
          transformOrigin={{ horizontal: 'right', vertical: 'top' }}
          transition={Fade}
        >
          <MenuItem onClick={this.handleOptionsClose}>Edit</MenuItem>
          <Divider/>
          <MenuItem onClick={this.handleDeleteProject}>Delete</MenuItem>
        </Menu>
        <Menu
          anchorEl={entityOptionsAnchorEl}
          open={Boolean(entityOptionsAnchorEl)}
          onClose={this.handleOptionsClose}
          anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
          getContentAnchorEl={null}
          transformOrigin={{ horizontal: 'right', vertical: 'top' }}
          transition={Fade}
        >
          <MenuItem onClick={this.handleOptionsClose}>Edit</MenuItem>
          <Divider/>
          <MenuItem onClick={this.handleOptionsClose}>Delete</MenuItem>
        </Menu>
      </div>
    );
  }
}

ProjectCard.propTypes = {
  classes: PropTypes.object.isRequired,
  project: PropTypes.object.isRequired
};

export default connect(null)(withStyles(styles1)(ProjectCard));
