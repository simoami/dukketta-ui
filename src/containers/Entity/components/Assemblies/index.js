import React, { Component }   from 'react';
import PropTypes              from 'prop-types';
import { withStyles }         from 'material-ui/styles';
import { NavLink }               from 'react-router-dom';

// Components
import Divider                from 'material-ui/Divider';
// import Menu, { MenuItem }     from 'material-ui/Menu';
import Button                 from 'material-ui/Button';
import IconButton             from 'material-ui/IconButton';
import List, {
  ListItem,
  ListItemIcon,
  ListItemSecondaryAction,
  ListItemText,
  ListSubheader
}                             from 'material-ui/List';
import {
  MoreVert as MoreVertIcon,
  Add as AddIcon
}                             from 'material-ui-icons';
import ExpandMore             from 'material-ui-icons/ExpandMore';
import Collapse               from 'material-ui/transitions/Collapse';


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
  primary: {
    paddingLeft: 0,
    paddingRight: 24
  },
  optionsAction: {
  }
});

class Assemblies extends Component {
  constructor(props) {
    super(props);
  }

  state = {
    snackbarOpen: false,
    collapsedAssemblies: {},
    assemblyOptionsAnchorEl: null,
    flowOptionsAnchorEl: null
  };

  handleSnackbarClose = (event, reason) => {

    if (reason === 'clickaway') {
      return;
    }
    this.setState({ open: false });
  };

  handleAddAssembly = () => {

    console.log('Add new assembly');
  };

  handleAssemblyOptionsClick = assembly => event => {

    console.log('Showing options for assembly:', assembly.name);
    this.setState({ assemblyOptionsAnchorEl: event.currentTarget });
  };

  handleFlowOptionsClick = (assembly, flow) => (event) => {

    console.log('Showing options for flow:', assembly.name, flow.name);
    this.setState({ flowyOptionsAnchorEl: event.currentTarget });
  };

  handleOptionsClose = () => {

    this.setState({ assemblyOptionsAnchorEl: null, flowOptionsAnchorEl: null });
  };

  handleExpand = id => event => {
    event.preventDefault();
    this.state.collapsedAssemblies[id] = !this.state.collapsedAssemblies[id];
    this.setState(this.state);
  };

  handleDeleteAssembly = (item) => {
    const { onShowDelete, onCancelDelete, onConfirmDeleteAssembly } = this.props;
    this.handleOptionsClose();
    onShowDelete({
      id: item.id,
      title: `Delete '${item.name}'?`,
      subheading: 'Are you sure you want to delete this item?',
      onConfirm: () => onConfirmDeleteAssembly(item),
      onClose: () => onCancelDelete(item)
    });
  };

  handleDeleteFlow = (item) => {
    const { onShowDelete, onCancelDelete, onConfirmDeleteFlow } = this.props;
    this.handleOptionsClose();
    onShowDelete({
      id: item.id,
      title: `Delete '${item.name}'?`,
      subheading: 'Are you sure you want to delete this item?',
      onConfirm: () => onConfirmDeleteFlow(item),
      onClose: () => onCancelDelete(item)
    });
  };

  render() {

    const defaultAssemblies = [
      { id: 1, name: 'Assembly One', flows: [
        { id: 1, name: 'Flow 1', type: 'inflow'},
        { id: 2, name: 'Flow 2', type: 'outflow'}
      ]},
      { id: 2, name: 'Assembly Two', flows: [
        { id: 3, name: 'Flow 3', type: 'inflow'},
        { id: 4, name: 'Flow 4', type: 'outflow'}
      ]}
    ];

    const { classes, entity, assemblies = defaultAssemblies } = this.props;



    return (
      <div className={styles}>
        <List subheader={<ListSubheader className="subheader">Assemblies</ListSubheader>} disablePadding>
          { assemblies.map(assembly => (
            <div className="assembly" key={assembly.id}>
              <ListItem
                button
                dense
                onClick={this.handleExpand(assembly.id)}
              >
                <ListItemIcon className="icon">
                  <ExpandMore className={this.state.collapsedAssemblies[assembly.id] ? 'twisty-icon collapsed' : 'twisty-icon'} />
                </ListItemIcon>
                <ListItemText
                  className={classes.primary}
                  primary={assembly.name}
                />
                <ListItemSecondaryAction className={classes.optionsAction}>
                  <IconButton
                    aria-label="Options"
                    aria-owns={open ? 'menu-appbar' : null}
                    aria-haspopup="true"
                    onClick={this.handleAssemblyOptionsClick(assembly)}
                  ><MoreVertIcon/></IconButton>
                </ListItemSecondaryAction>
              </ListItem>
              <Collapse in={!this.state.collapsedAssemblies[assembly.id]} timeout="auto" unmountOnExit>
                <List component="div" disablePadding>
                  { assembly.flows.map(flow => (
                    <div className="flow" key={`${assembly.id}-${flow.id}`}>
                      <ListItem
                        button
                        dense
                        component={NavLink}
                        to={`/projects/${entity && entity.project.id}/entity/${entity && entity.id}/flow/${flow.id}`}
                      >
                        <ListItemIcon className={'icon'}><AddIcon/></ListItemIcon>
                        <ListItemText
                          disableTypography
                          className={`label-primary ${classes.primary}`}
                          primary={flow.name} />
                      </ListItem>
                    </div>
                  ))}
                </List>
                <Button fullWidth>Add Flow</Button>
              </Collapse>
            </div>
          ))}
          { assemblies.length === 0 && (
            <ListItem dense disableGutters>
              <ListItemText
                className="empty-list"
                secondary={'No assemblies to display'} />
            </ListItem>
          )}
        </List>
        <Divider/>
        <div className="icon-button">
          <Button color="inherit" size="small" fullWidth onClick={this.handleAddAssembly}>
            <div className="icon-circle"><AddIcon/></div>
            New Assembly</Button>
        </div>
        <div className="icon-button">
          <Button color="inherit" size="small" fullWidth onClick={this.handleAddAssembly}>
            <div className="icon-circle"><AddIcon/></div>
            New Assembly from Library</Button>
        </div>
      </div>
    );
  }
}

Assemblies.propTypes = {
  classes: PropTypes.object.isRequired,
  entity: PropTypes.object,
  assemblies: PropTypes.arrayOf(PropTypes.object)
  // onShowDelete: PropTypes.func.isRequired,
  // onCancelDelete: PropTypes.func.isRequired,
  // onConfirmDeleteProject: PropTypes.func.isRequired,
  // onConfirmDeleteEntity: PropTypes.func.isRequired
};

export default withStyles(styles1)(Assemblies);
