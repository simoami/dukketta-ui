import React, { Component }   from 'react';
import PropTypes              from 'prop-types';
import { inject, observer }   from 'mobx-react';
import { withStyles }         from 'material-ui/styles';
import { NavLink, withRouter } from 'react-router-dom';
import Fade                   from 'material-ui/transitions/Fade';

// Components
import SvgIcon                from 'material-ui/SvgIcon';
import Divider                from 'material-ui/Divider';
import Menu, { MenuItem }     from 'material-ui/Menu';
import ConfirmationDialog     from 'components/ConfirmationDialog';
import FieldDialog            from 'components/FieldDialog';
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
  Add as AddIcon,
  Flare as FlareIcon,
  BorderColor as EditIcon,
  Delete as DeleteIcon,
  Equalizer as ReportIcon,
  ContentCopy as ContentCopyIcon,
  CreateNewFolder as CreateNewFolderIcon
}                             from 'material-ui-icons';
import ExpandMore             from 'material-ui-icons/ExpandMore';
import Collapse               from 'material-ui/transitions/Collapse';


const InflowIcon = props => (
  <SvgIcon {...props}>
    <path fillRule="evenodd" d="M11.2755016,11.7250606 L11.2755016,8.81435105 C11.2439373,8.81427845 11.2081713,8.81395391 11.1687044,8.81395391 L7.56005859,8.81395391 L7.56005859,7.61395391 L11.1687044,7.61395391 C12.1863928,7.61395391 12.4755016,7.85780236 12.4755016,8.81010112 L12.4755016,11.7200791 L13.5276408,10.66794 L14.4610217,11.6013209 L11.8730109,14.1893317 L9.28500009,11.6013209 L10.218381,10.66794 L11.2755016,11.7250606 Z M6,13.5 L6,16.5 L18,16.5 L18,13.5 L19.5,13.5 L19.5,18 L4.5,18 L4.5,13.5 L6,13.5 Z"/>
  </SvgIcon>
);
const OutflowIcon = props => (
  <SvgIcon {...props}>
    <path fillRule="evenodd" d="M6,13.5 L6,16.5 L18,16.5 L18,13.5 L19.5,13.5 L19.5,18 L4.5,18 L4.5,13.5 L6,13.5 Z M13.8417209,8.95949902 L12.790603,7.90838109 L13.723984,6.97500014 L16.3119948,9.56301096 L13.723984,12.1510218 L12.790603,11.2176408 L13.8487448,10.159499 L10.4105371,10.159499 C10.3499999,10.159499 10.3499999,10.159499 10.3499999,10.2662962 L10.3499999,13.8749421 L9.14999986,13.8749421 L9.14999986,10.2662962 C9.14999986,9.23686476 9.40921198,8.95949902 10.4105371,8.95949902 L13.8417209,8.95949902 Z"/>
  </SvgIcon>
);


/* component styles */
import { styles } from './styles.scss';

const styles1 = theme => ({
  leftIcon: {
    marginRight: theme.spacing.unit
  },
  inflow: {
    color: theme.standards.colors.natural.darkGreen
  },
  outflow: {
    color: theme.standards.colors.natural.lightRed
  },
  assembly: {
    backgroundColor: theme.standards.colors.gray[100]
  },
  flow: {
    marginTop: theme.spacing.unit,
    marginBottom: theme.spacing.unit,
    paddingTop: theme.spacing.unit - 1,
    paddingBottom: theme.spacing.unit - 1
  },
  primary: {
    paddingLeft: 0,
    paddingRight: 24
  },
  secondary: {
    fontSize: '0.7rem',
    paddingLeft: 0,
    paddingRight: 24
  },
  listItemGutters: {
    paddingLeft: theme.spacing.unit,
    paddingRight: theme.spacing.unit
  }
});

@inject('assemblyStore')
@observer
class Assemblies extends Component {

  state = {
    assembly: null,
    flow: null,
    assemblyOptionsAnchorEl: null,
    flowOptionsAnchorEl: null,
    showDeleteAssemblyPrompt: false,
    showDeleteFlowPrompt: false,
    showCreateAssemblyPrompt: false,
    showRenameAssemblyPrompt: false,
    collapsedAssemblies: {}
  };

  componentDidMount() {
    this.loadData();
  }

  loadData = () => {
    const { entityId } = this.props;
    this.props.assemblyStore.getAllByEntityId(entityId);
  };

  onToggleAssembly = id => event => {
    event.preventDefault();
    this.state.collapsedAssemblies[id] = !this.state.collapsedAssemblies[id];
    this.setState(this.state);
  };

  onShowAssemblyMenu = assembly => event => {

    this.setState({ assembly, assemblyOptionsAnchorEl: event.currentTarget }, () => (this.nextAction = undefined));
  };

  onShowFlowMenu = flow => event => {

    this.setState({ flow, flowOptionsAnchorEl: event.currentTarget }, () => (this.nextAction = undefined));
  };

  onOptionsClose = () => {

    this.setState({
      assemblyOptionsAnchorEl: null,
      flowOptionsAnchorEl: null
    });
  };

  onShowCreateAssembly = () => {
    this.onOptionsClose();
    this.setState({ showCreateAssemblyPrompt: true });
  };

  onShowRenameAssembly = () => {
    this.nextAction = () => this.setState({ showRenameAssemblyPrompt: true });
    this.onOptionsClose();
  };

  onShowDeleteAssembly = () => {
    this.onOptionsClose();
    this.setState({ showDeleteAssemblyPrompt: true });
  };

  onShowDeleteFlow = () => {
    this.onOptionsClose();
    this.setState({ showDeleteFlowPrompt: true })
  };

  onCancelDialog = () => {
    this.setState({
      showDeleteAssemblyPrompt: false,
      showDeleteFlowPrompt: false,
      showCreateAssemblyPrompt: false,
      showRenameAssemblyPrompt: false
    });
  };

  onDeleteAssembly = (item) => {
    const {assemblyStore} = this.props;
    assemblyStore.deleteAssembly(item);
  };

  onDeleteFlow = (item) => {
    // const { flowStore } = this.props;
    console.log(`Delete ${item.name}`)
  };

  onConfirmCreateAssembly = name => {
    const { entityId } = this.props;
    this.props.assemblyStore.create({
      name,
      entityId
    });
  };

  onConfirmRenameAssembly = name => {
    const { assembly } = this.state;
    this.props.assemblyStore.updateById(assembly, { name });
  };

  render() {

    const defaultFlows = [
      { id: 1, name: 'Flow 1', type: 'inflow'},
      { id: 2, name: 'Flow 2', type: 'outflow'}
    ];

    const {
      classes,
      assemblyStore,
      entityBasePath
    } = this.props;

    const assemblies = assemblyStore.items;

    const {
      assembly,
      flow,
      assemblyOptionsAnchorEl,
      flowOptionsAnchorEl,
      showDeleteAssemblyPrompt,
      showDeleteFlowPrompt,
      showCreateAssemblyPrompt,
      showRenameAssemblyPrompt
    } = this.state;


    return (
      <div className={styles}>
        <List subheader={<ListSubheader>Assemblies</ListSubheader>} disablePadding>
          { assemblies.map(assembly => (
            <div className="assembly" key={assembly.id}>
              <ListItem
                button
                dense
                classes={{
                  button: classes.assembly,
                  gutters: classes.listItemGutters
                }}
                onClick={this.onToggleAssembly(assembly.id)}
              >
                <ListItemIcon className="icon">
                  <ExpandMore className={this.state.collapsedAssemblies[assembly.id] ? 'twisty-icon collapsed' : 'twisty-icon'} />
                </ListItemIcon>
                <ListItemText
                  className={classes.primary}
                  primary={assembly.name}
                />
                <ListItemSecondaryAction>
                  <IconButton
                    aria-label="Options"
                    aria-haspopup="true"
                    onClick={this.onShowAssemblyMenu(assembly)}
                  ><MoreVertIcon/></IconButton>
                </ListItemSecondaryAction>
              </ListItem>
              <Collapse in={!this.state.collapsedAssemblies[assembly.id]} timeout="auto" unmountOnExit>
                <List component="div" disablePadding>
                  { (assembly.flows || (assembly.name == 'Default Assembly' ? defaultFlows : [])).map(flow => (
                    <div key={`${assembly.id}-${flow.id}`}>
                      <ListItem
                        className={classes.flow}
                        button
                        dense
                        classes={{
                          gutters: classes.listItemGutters
                        }}
                        component={NavLink}
                        to={`${entityBasePath}/flow/${flow.id}`}
                      >

                        { flow.type === 'inflow' && (<ListItemIcon className={'icon'}><InflowIcon className={classes.inflow}/></ListItemIcon>) }
                        { flow.type === 'outflow' && (<ListItemIcon className={'icon'}><OutflowIcon className={classes.outflow}/></ListItemIcon>) }

                        <ListItemText
                          disableTypography
                          className={`label-primary ${classes.secondary}`}
                          primary={flow.name} />
                        <ListItemSecondaryAction>
                          <IconButton
                            aria-label="Options"
                            aria-haspopup="true"
                            onClick={this.onShowFlowMenu(flow)}
                          ><MoreVertIcon/></IconButton>
                        </ListItemSecondaryAction>
                      </ListItem>
                    </div>
                  ))}
                  { (assembly.name !== 'Default Assembly' && (!assembly.flows || !assembly.flows.length)) && (
                    <ListItem dense disableGutters>
                      <ListItemText
                        className="empty-list"
                        secondary={'This assembly is empty.'} />
                    </ListItem>
                  )}
                </List>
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
        <Divider className="separation"/>
        <div className="icon-button">
          <Button color="inherit" size="small" fullWidth onClick={this.onShowCreateAssembly}>
            {/*<CreateNewFolder />*/}
            <CreateNewFolderIcon className={classes.leftIcon}/>
            New Assembly</Button>
        </div>
        <div className="icon-button">
          <Button color="inherit" size="small" fullWidth onClick={this.onShowCreateAssembly}>
            <FlareIcon className={classes.leftIcon}/>
            Package Assemblies</Button>
        </div>

        <Menu
          anchorEl={assemblyOptionsAnchorEl}
          open={Boolean(assemblyOptionsAnchorEl)}
          getContentAnchorEl={null}
          anchorOrigin={{ horizontal: 'right', vertical: 'top' }}
          transition={Fade}
          onRequestClose={this.onOptionsClose}
          onExited={() => this.nextAction && this.nextAction()}
        >
          <MenuItem onClick={this.onOptionsClose}><AddIcon className={classes.leftIcon}/>Add Flow</MenuItem>
          <Divider/>
          <MenuItem onClick={this.onShowRenameAssembly}><EditIcon className={classes.leftIcon}/>Rename</MenuItem>
          <MenuItem onClick={this.onOptionsClose}><ContentCopyIcon className={classes.leftIcon}/>Make a Copy</MenuItem>
          <Divider/>
          <MenuItem onClick={() => this.onShowDeleteAssembly(assembly)}><DeleteIcon className={classes.leftIcon}/>Remove</MenuItem>
        </Menu>

        <Menu
          anchorEl={flowOptionsAnchorEl}
          open={Boolean(flowOptionsAnchorEl)}
          getContentAnchorEl={null}
          anchorOrigin={{ horizontal: 'right', vertical: 'top' }}
          transition={Fade}
          onRequestClose={this.onOptionsClose}
          onExited={() => this.nextAction && this.nextAction()}
        >
          <MenuItem onClick={this.onOptionsClose}><ReportIcon className={classes.leftIcon}/>View Report</MenuItem>
          <MenuItem onClick={this.onOptionsClose}><ContentCopyIcon className={classes.leftIcon}/>Make a Copy</MenuItem>
          <Divider/>
          <MenuItem onClick={() => this.onShowDeleteFlow(flow)}><DeleteIcon className={classes.leftIcon}/>Remove</MenuItem>
        </Menu>

        <ConfirmationDialog
          open={showDeleteAssemblyPrompt}
          title={`Remove '${assembly && assembly.name}'?`}
          subheading={'Are you sure you want to remove this item?'}
          onConfirm={() => this.onDeleteAssembly(assembly)}
          onClose={this.onCancelDialog}
        />

        <ConfirmationDialog
          open={showDeleteFlowPrompt}
          title={`Remove '${flow && flow.name}'?`}
          subheading={'Are you sure you want to remove this item?'}
          onConfirm={() => this.onDeleteFlow(flow)}
          onClose={this.onCancelDialog}
        />

        <FieldDialog
          open={showCreateAssemblyPrompt}
          title="Create New Assembly"
          subheading="Please enter a name for the assembly"
          confirmLabel="Create"
          fullWidth
          maxWidth="xs"
          onConfirm={this.onConfirmCreateAssembly}
          onClose={this.onCancelDialog}
        />

        <FieldDialog
          open={showRenameAssemblyPrompt}
          title="Rename Assembly"
          confirmLabel="Rename"
          fullWidth
          maxWidth="xs"
          fieldValue={assembly ? assembly.name : ''}
          onConfirm={this.onConfirmRenameAssembly}
          onClose={this.onCancelDialog}
        />

      </div>
    );
  }
}

Assemblies.propTypes = {
  classes: PropTypes.object.isRequired,
  entity: PropTypes.object,
  assemblies: PropTypes.arrayOf(PropTypes.object),
  entityId: PropTypes.string,
  entityBasePath: PropTypes.string
  // onShowDelete: PropTypes.func.isRequired,
  // onCancelDialog: PropTypes.func.isRequired,
  // onConfirmDeleteProject: PropTypes.func.isRequired,
  // onConfirmDeleteEntity: PropTypes.func.isRequired
};

export default withRouter(withStyles(styles1)(Assemblies));
