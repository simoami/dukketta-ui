import React, { Component }   from 'react';
import PropTypes              from 'prop-types';
import { inject, observer }   from 'mobx-react';
import { withStyles }         from 'material-ui/styles';
import { NavLink, withRouter } from 'react-router-dom';

// Components
import Fade                   from 'material-ui/transitions/Fade';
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
import MoreVertIcon from 'material-ui-icons/MoreVert';
import AddIcon from 'material-ui-icons/Add';
import FlareIcon from 'material-ui-icons/Flare';
import EditIcon from 'material-ui-icons/BorderColor';
import DeleteIcon from 'material-ui-icons/Delete';
import ReportIcon from 'material-ui-icons/Equalizer';
import ContentCopyIcon from 'material-ui-icons/ContentCopy';
import CreateNewFolderIcon from 'material-ui-icons/CreateNewFolder';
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
  },
  optionIcon: {
    width: theme.spacing.unit * 4,
    height: theme.spacing.unit * 4
  }
});

const mapStateToProps = stores => ({
  viewStore: stores.viewStore,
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
    flow: null,
    collapsedAssemblies: {}
  };

  componentDidMount() {
    this.loadData();
  }

  loadData = () => {
    const { entityId } = this.props;
    this.props.assemblyStore.getAll(entityId);
  };

  onToggleAssembly = id => event => {
    event.preventDefault();
    const newState = Object.assign({}, this.state.collapsedAssemblies);
    newState[id] = !newState[id];
    this.setState({ collapsedAssemblies: newState });
  };

  onFlowSelect = flow => {
    const { flowStore } = this.props;
    if (flowStore.item.id !== flow.id) {
      flowStore.setItem(flow);
    }
  };

  onShowAssemblyMenu = assembly => event => {

    this.props.assemblyStore.setActive(assembly);
    this.props.viewStore.toggleAssemblyContextMenu(event.currentTarget);
  };

  onShowFlowMenu = flow => event => {

    this.props.flowStore.setActive(flow);
    this.props.viewStore.toggleFlowContextMenu(event.currentTarget);
  };

  onConfirmCreateAssembly = name => {

    const { entityId } = this.props;
    this.props.assemblyStore.create(entityId, {
      name,
      entityId
    });
  };

  onConfirmRenameAssembly = name => {

    const { entityId, assemblyStore } = this.props;
    assemblyStore.updateById(entityId, assemblyStore.item, { name });
  };

  onConfirmDeleteAssembly = () => {

    const { entityId, assemblyStore } = this.props;
    assemblyStore.destroy(entityId, assemblyStore.item)
  };

  onConfirmDeleteFlow = () => {

    this.props.flowStore.destroy(this.props.flowStore.item)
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
                    className={classes.optionIcon}
                    onClick={this.onShowAssemblyMenu(assembly)}
                  ><MoreVertIcon viewBox="-2 -2 28 28"/></IconButton>
                </ListItemSecondaryAction>
              </ListItem>
              <Collapse in={!this.state.collapsedAssemblies[assembly.id]} timeout="auto" unmountOnExit>
                <List component="div" disablePadding>
                  { (assembly.flows || (assembly.name === 'Default Assembly' ? defaultFlows : [])).map(flow => (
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
                            size="small"
                            aria-label="Options"
                            aria-haspopup="true"
                            className={classes.optionIcon}
                            onClick={this.onShowFlowMenu(flow)}
                          ><MoreVertIcon viewBox="-2 -2 28 28"/></IconButton>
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
          <Button color="inherit" size="small" fullWidth onClick={this.props.viewStore.toggleCreateAssemblyDialog}>
            {/*<CreateNewFolder />*/}
            <CreateNewFolderIcon className={classes.leftIcon}/>
            New Assembly</Button>
        </div>
        <div className="icon-button">
          <Button color="inherit" size="small" fullWidth onClick={this.props.viewStore.toggleCreateAssemblyDialog}>
            <FlareIcon className={classes.leftIcon}/>
            Package Assemblies</Button>
        </div>

        <Menu
          getContentAnchorEl={null}
          anchorOrigin={{ horizontal: 'right', vertical: -4 }}
          transition={Fade}
          anchorEl={this.props.viewStore.assemblyContextMenuEl}
          open={this.props.viewStore.isAssemblyContextMenuShown}
          onClose={this.props.viewStore.toggleAssemblyContextMenu}
        >
          <MenuItem onClick={this.props.viewStore.toggleAssemblyContextMenu}><AddIcon className={classes.leftIcon}/>Add Flow</MenuItem>
          <Divider/>
          <MenuItem onClick={this.props.viewStore.toggleRenameAssemblyDialog}><EditIcon className={classes.leftIcon}/>Rename</MenuItem>
          <MenuItem onClick={this.props.viewStore.toggleAssemblyContextMenu}><ContentCopyIcon className={classes.leftIcon}/>Make a Copy</MenuItem>
          <Divider/>
          <MenuItem onClick={this.props.viewStore.toggleDeleteAssemblyPrompt}><DeleteIcon className={classes.leftIcon}/>Remove</MenuItem>
        </Menu>

        <Menu
          getContentAnchorEl={null}
          anchorOrigin={{ horizontal: 'right', vertical: -4 }}
          transition={Fade}
          anchorEl={this.props.viewStore.flowContextMenuEl}
          open={this.props.viewStore.isFlowContextMenuShown}
          onClose={this.props.viewStore.toggleFlowContextMenu}
        >
          <MenuItem onClick={this.props.viewStore.toggleFlowContextMenu}><ReportIcon className={classes.leftIcon}/>View Report</MenuItem>
          <MenuItem onClick={this.props.viewStore.toggleFlowContextMenu}><ContentCopyIcon className={classes.leftIcon}/>Make a Copy</MenuItem>
          <Divider/>
          <MenuItem onClick={this.props.viewStore.toggleDeleteFlowPrompt}><DeleteIcon className={classes.leftIcon}/>Remove</MenuItem>
        </Menu>

        <ConfirmationDialog
          open={this.props.viewStore.isDeleteAssemblyPromptShown}
          title={`Remove '${this.props.assemblyStore.itemName}'?`}
          subheading={'Are you sure you want to remove this item?'}
          onConfirm={this.onConfirmDeleteAssembly}
          onClose={this.props.viewStore.toggleDeleteAssemblyPrompt}
        />
        <ConfirmationDialog
          open={this.props.viewStore.isDeleteFlowPromptShown}
          title={`Remove '${this.props.flowStore.itemName}'?`}
          subheading={'Are you sure you want to remove this item?'}
          onConfirm={this.onConfirmDeleteFlow}
          onClose={this.props.viewStore.toggleDeleteFlowPrompt}
        />

        <FieldDialog
          open={this.props.viewStore.isCreateAssemblyDialogShown}
          title="Create New Assembly"
          subheading="Please enter a name for the assembly"
          confirmLabel="Create"
          fullWidth
          maxWidth="xs"
          onConfirm={this.onConfirmCreateAssembly}
          onClose={this.props.viewStore.toggleCreateAssemblyDialog}
        />

        <FieldDialog
          open={this.props.viewStore.isRenameAssemblyDialogShown}
          title="Rename Assembly"
          confirmLabel="Rename"
          fullWidth
          maxWidth="xs"
          fieldValue={this.props.assemblyStore.itemName}
          onConfirm={this.onConfirmRenameAssembly}
          onClose={this.props.viewStore.toggleRenameAssemblyDialog}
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
