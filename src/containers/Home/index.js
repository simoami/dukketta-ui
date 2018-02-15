import React, { Component }   from 'react';
import PropTypes              from 'prop-types';
import { withStyles }         from 'material-ui/styles';
import { PageLayout, Content } from 'containers/PageLayout';
import Fade from 'material-ui/transitions/Fade';

// Components
import Snackbar               from 'material-ui/Snackbar';
import Divider                from 'material-ui/Divider';
import Menu, { MenuItem }     from 'material-ui/Menu';
import Button                 from 'material-ui/Button';
import IconButton             from 'material-ui/IconButton';
import Header                 from 'containers/Header';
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
import Dialog, {
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle
}                             from 'material-ui/Dialog';
import { Panel, PanelHeader } from 'components/Panel';
import EntityIcon             from './icon-entity.png'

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

class Home extends Component {
  constructor(props) {
    super(props);
  }

  state = {
    snackbarOpen: false,
    projectOptionsAnchorEl: null,
    entityOptionsAnchorEl: null,
    deleteProjectOpen: false
  };

  handleSnackbarClose = (event, reason) => {

    if (reason === 'clickaway') {
      return;
    }
    this.setState({ open: false });
  };

  handleAddProject = () => {

    console.log('Add new project');
  };

  handleEntityClick = value => () => {

    console.log('Open Entity: ', value);
  };

  handleAddEntity = value => () => {

    console.log('Add new entity to project:', value)
  };

  handleProjectOptionsClick = project => event => {

    console.log('Showing options for project:', project);
    this.setState({ projectOptionsAnchorEl: event.currentTarget });
  };

  handleEntityOptionsClick = (project, entity) => (event) => {

    console.log('Showing options for entity:', project, entity);
    this.setState({ entityOptionsAnchorEl: event.currentTarget });
  };

  handleOptionsClose = () => {

    this.setState({ projectOptionsAnchorEl: null, entityOptionsAnchorEl: null });
  };

  handleDeleteProjectClose = () => {

    this.setState({ deleteProjectOpen: false });
  };

  render() {

    const { classes } = this.props;
    const {
      snackbarOpen,
      projectOptionsAnchorEl,
      entityOptionsAnchorEl
    } = this.state;

    const projects = [
      {
        id: 1,
        name: 'Default Project',
        description: 'This is a short summary of the project',
        entities: [
          { id: 1, name: 'Entity One', description: 'This is a short summary of the entity' },
          { id: 2, name: 'Entity Two', description: null }
        ]
      },
      {
        id: 2,
        name: 'Second Project',
        description: null,
        entities: [
          { id: 3, name: 'Entity Three', description: 'This is a short summary of the entity' }
        ]
      }
    ];

    return (
      <div className={['container', styles].join(' ')}>
        <Header />
        <Snackbar
          message="Test"
          open={snackbarOpen}
          anchorOrigin={{ vertical: 'top', horizontal: 'center' }}
          autoHideDuration={6000} onClose={this.handleSnackbarClose}
          SnackbarContentProps={{ className: classes.snackbarContent }}
          className={classes.snackbar}
        />
        <Panel square>
          <PanelHeader title="Projects">
            <Button
              raised
              color="primary"
              onClick={this.handleAddProject}
            >
              Add Project</Button>
          </PanelHeader>
        </Panel>

        <PageLayout fluid>
          {/*<Sidebar style={{marginTop: 20}}>Left Nav</Sidebar>*/}
          <Content style={{marginTop: 20, marginLeft: 20, marginRight: 20}}>

            { projects.map(project => (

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
                    onClick={this.handleAddEntity(project.id)}
                  >Add Entity</Button>
                  <IconButton
                    color="inherit"
                    aria-label="Options"
                    aria-owns={open ? 'menu-appbar' : null}
                    aria-haspopup="true"
                    onClick={this.handleProjectOptionsClick(project.id)}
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
                            onClick={this.handleEntityOptionsClick(project.id, entity.id)}
                          ><MoreVertIcon/></IconButton>
                        </ListItemSecondaryAction>
                      </ListItem>
                    ))}
                    </List>
                  </div>
                </CardContent>
              </Card>
            ))}
          </Content>
        </PageLayout>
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
          <MenuItem onClick={() => { this.handleOptionsClose(); this.state.deleteProjectOpen = true; }}>Delete</MenuItem>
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

        <Dialog
          open={this.state.deleteProjectOpen}
          onClose={this.handleDeleteProjectClose}
          aria-labelledby="alert-dialog-title"
          aria-describedby="alert-dialog-description"
        >
          <DialogTitle>{"Delete Project"}</DialogTitle>
          <DialogContent>
            <DialogContentText>
              Are you sure you want to delete this project?
            </DialogContentText>
          </DialogContent>
          <DialogActions>
            <Button onClick={this.handleDeleteProjectClose} color="primary">No</Button>
            <Button onClick={this.handleDeleteProjectClose} color="primary" autoFocus>Yes</Button>
          </DialogActions>
        </Dialog>

      </div>
    );
  }
}

Home.propTypes = {
  classes: PropTypes.object.isRequired
};

export default withStyles(styles1)(Home);
