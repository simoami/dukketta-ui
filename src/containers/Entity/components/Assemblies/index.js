import React, { Component }   from 'react';
import PropTypes              from 'prop-types';
import { inject, observer }   from 'mobx-react';
import { withStyles }         from 'material-ui/styles';
import { NavLink, withRouter } from 'react-router-dom';
import Fade                   from 'material-ui/transitions/Fade';

// Components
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
import InflowIcon             from 'components/SvgIcons/Inflow';
import OutflowIcon            from 'components/SvgIcons/Outflow';

/* component styles */
import { styles } from './styles.scss';

const styles1 = theme => ({
  leftIcon: {
    marginRight: theme.spacing.unit
  },
  subheader: {
    paddingLeft: 0,
    paddingRight: 0,
    textTransform: 'uppercase'
  },
  assembly: {
    backgroundColor: theme.standards.colors.gray[100]
  },
  inflow: {
    color: theme.standards.colors.natural.darkGreen
  },
  outflow: {
    color: theme.standards.colors.natural.lightRed
  },
  flow: {
    marginTop: theme.spacing.unit,
    marginBottom: theme.spacing.unit,
    paddingTop: theme.spacing.unit - 1,
    paddingBottom: theme.spacing.unit - 1,
    borderRadius: 0,
    '&.active': {
      background: theme.standards.colors.gray[1000],
      '& .label-primary, & .icon': {
        color: theme.palette.common.white,
        fill: theme.palette.common.white
      },
      '&+div svg': {
        color: theme.palette.common.white
      }
    }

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

const mapStateToProps = stores => ({
  assemblyStore: stores.assemblyStore,
  flowStore: stores.flowStore,
  loading: stores.assemblyStore.loading,
  assemblies: stores.assemblyStore.items,
  flow: stores.flowStore.item
});

@inject(mapStateToProps)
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

  onFlowSelect = flow => {
    const { flowStore } = this.props;
    if (flowStore.item.id !== flow.id) {
      flowStore.setItem(flow);
    }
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
    this.props.assemblyStore.destroy(item);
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
      entityBasePath,
      assemblies
    } = this.props;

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
        <List subheader={<ListSubheader className={classes.subheader}>Assemblies</ListSubheader>} disablePadding>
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
                        onClick={() => this.onFlowSelect(flow)}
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
          onClose={this.onOptionsClose}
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
          onClose={this.onOptionsClose}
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
};

export default withRouter(withStyles(styles1)(Assemblies));
