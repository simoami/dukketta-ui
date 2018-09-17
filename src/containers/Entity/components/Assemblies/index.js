import React, { Component }   from 'react';
import PropTypes              from 'prop-types';
import { compose }            from 'recompose';
import { inject, observer }   from 'mobx-react';
import { withStyles }         from '@material-ui/core/styles';
import { NavLink, withRouter } from 'react-router-dom';

// Components
import Fade                   from '@material-ui/core/Fade';
import Divider                from '@material-ui/core/Divider';
import Menu                   from '@material-ui/core/Menu';
import MenuItem               from '@material-ui/core/MenuItem';
import ConfirmationDialog     from 'components/ConfirmationDialog';
import FieldDialog            from 'components/FieldDialog';
import Button                 from '@material-ui/core/Button';
import IconButton             from '@material-ui/core/IconButton';
import List                     from '@material-ui/core/List';
import ListItem                 from '@material-ui/core/ListItem';
import ListItemIcon             from '@material-ui/core/ListItemIcon';
import ListItemSecondaryAction  from '@material-ui/core/ListItemSecondaryAction';
import ListItemText             from '@material-ui/core/ListItemText';
import MoreVertIcon from '@material-ui/icons/MoreVert';
import AddIcon from '@material-ui/icons/Add';
import FlareIcon from '@material-ui/icons/Flare';
import EditIcon from '@material-ui/icons/BorderColor';
import DeleteIcon from '@material-ui/icons/Delete';
import ReportIcon from '@material-ui/icons/Equalizer';
import ContentCopyIcon from '@material-ui/icons/ContentCopy';
import CreateNewFolderIcon from '@material-ui/icons/CreateNewFolder';
import ExpandMore             from '@material-ui/icons/ExpandMore';
import Collapse               from '@material-ui/core/Collapse';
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
    backgroundColor: theme.standards.colors.gray[100],
    borderRadius: 2,
    boxShadow: '0 1px 2px rgba(0,0,0,0.08)'
  },
  inflow: {
    color: theme.standards.colors.natural.darkGreen
  },
  outflow: {
    color: theme.standards.colors.natural.lightRed
  },
  flow: {
    marginTop: theme.spacing.unit / 1.5,
    marginBottom: theme.spacing.unit / 1.5,
    paddingTop: theme.spacing.unit / 1.5,
    paddingBottom: theme.spacing.unit / 1.5,
    borderRadius: 2,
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
    fontSize: theme.typography.pxToRem(12),
    fontWeight: theme.typography.fontWeightRegular,
    paddingLeft: 0,
    paddingRight: 24,
    maxHeight: '3em',
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    display: '-webkit-box',
    '-webkit-line-clamp': 2,
    '-webkit-box-orient': 'vertical'

  },
  assemblyGutters: {
    paddingLeft: theme.spacing.unit,
    paddingRight: theme.spacing.unit
  },
  flowGutters: {
    paddingLeft: theme.spacing.unit * 2,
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
  selectedItem: stores.viewStore.selected
});

@inject(mapStateToProps)
@observer
class Assemblies extends Component {

  state = {
    flow: null,
    collapsedAssemblies: {}
  };

  componentDidMount() {
    this.loadData(this.props.entityId);
  }

  componentDidUpdate(prevProps) {

    if (this.props.entityId !== prevProps.entityId) {
      this.loadData(this.props.entityId);
    }
  }


  loadData = (id) => {
    this.props.assemblyStore.getAll(id);
  };

  onToggleAssembly = id => event => {
    event.preventDefault();
    const newState = Object.assign({}, this.state.collapsedAssemblies);
    newState[id] = !newState[id];
    this.setState({ collapsedAssemblies: newState });
  };

  onFlowSelect = flow => {
    const { flowStore, viewStore, selectedItem } = this.props;
    if (!selectedItem || selectedItem.id !== flow.id) {
      // save a call to load the flow. simulate a loaded flow for other view / tabs to reference.
      flowStore.setItem(flow);
      viewStore.setSelected(flow);
    }
  };

  onShowAssemblyMenu = assembly => event => {

    this.props.viewStore.setSelected(assembly);
    this.props.viewStore.toggleAssemblyContextMenu(event.currentTarget);
  };

  onShowFlowMenu = flow => event => {

    this.props.viewStore.setSelected(flow);
    this.props.viewStore.toggleFlowContextMenu(event.currentTarget);
  };

  onShowCreateFlowDialog = () => {

    this.props.viewStore.toggleCreateFlowDialog();
  };

  onConfirmCreateAssembly = name => {

    const { entityId, projectId } = this.props;
    this.props.assemblyStore.create({
      name,
      entityId,
      projectId
    });
  };

  onConfirmRenameAssembly = name => {

    const { assemblyStore, selectedItem, projectId, entityId } = this.props;
    const item = {
      id: selectedItem.id,
      name,
      projectId,
      entityId
    };
    assemblyStore.updateById(item);
  };

  onConfirmDeleteAssembly = () => {

    const { assemblyStore, selectedItem } = this.props;
    assemblyStore.destroy(selectedItem);
  };

  onConfirmDeleteFlow = () => {

    this.props.flowStore.destroy(this.props.selectedItem);
  };

  render() {

    const {
      classes,
      entityBasePath,
      assemblies,
      viewStore,
      selectedItem
    } = this.props;

    const selectedName = selectedItem ? selectedItem.name : '';

    return (
      <div className={styles}>
        <List disablePadding>
          { assemblies.map(assembly => (
            <div className="assembly" key={assembly.id}>
              <ListItem
                button
                dense
                classes={{
                  button: classes.assembly,
                  gutters: classes.assemblyGutters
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
                  { (assembly.flows || []).map(flow => (
                    <div key={`${assembly.id}-${flow.id}`}>
                      <ListItem
                        className={classes.flow}
                        button
                        dense
                        classes={{
                          gutters: classes.flowGutters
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
                  { (!assembly.flows || !assembly.flows.length) && (
                    <ListItem dense disableGutters>
                      <ListItemText
                        className="empty-list"
                        secondary={'This group is empty.'} />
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
                secondary={'No groups to display'} />
            </ListItem>
          )}
        </List>
        <Divider className="separation"/>
        <div className="icon-button">
          <Button color="inherit" size="small" fullWidth onClick={viewStore.toggleCreateAssemblyDialog}>
            <CreateNewFolderIcon className={classes.leftIcon}/>
            New Group</Button>
        </div>
        <div className="icon-button">
          <Button color="inherit" size="small" fullWidth onClick={viewStore.toggleCreateAssemblyDialog}>
            <FlareIcon className={classes.leftIcon}/>
            Predefined Groups</Button>
        </div>

        <Menu
          getContentAnchorEl={null}
          anchorOrigin={{ horizontal: 'right', vertical: -4 }}
          TransitionComponent={Fade}
          anchorEl={viewStore.assemblyContextMenuEl}
          open={viewStore.isAssemblyContextMenuShown}
          onClose={viewStore.toggleAssemblyContextMenu}
        >
          <MenuItem onClick={this.onShowCreateFlowDialog}><AddIcon className={classes.leftIcon}/>Add Flow</MenuItem>
          <Divider/>
          <MenuItem onClick={viewStore.toggleRenameAssemblyDialog}><EditIcon className={classes.leftIcon}/>Rename</MenuItem>
          <MenuItem onClick={viewStore.toggleAssemblyContextMenu}><ContentCopyIcon className={classes.leftIcon}/>Make a Copy</MenuItem>
          <Divider/>
          <MenuItem onClick={viewStore.toggleDeleteAssemblyPrompt}><DeleteIcon className={classes.leftIcon}/>Remove</MenuItem>
        </Menu>

        <Menu
          getContentAnchorEl={null}
          anchorOrigin={{ horizontal: 'right', vertical: -4 }}
          TransitionComponent={Fade}
          anchorEl={viewStore.flowContextMenuEl}
          open={viewStore.isFlowContextMenuShown}
          onClose={viewStore.toggleFlowContextMenu}
        >
          <MenuItem onClick={viewStore.toggleFlowContextMenu}><ReportIcon className={classes.leftIcon}/>View Report</MenuItem>
          <MenuItem onClick={viewStore.toggleFlowContextMenu}><ContentCopyIcon className={classes.leftIcon}/>Make a Copy</MenuItem>
          <Divider/>
          <MenuItem onClick={viewStore.toggleDeleteFlowPrompt}><DeleteIcon className={classes.leftIcon}/>Remove</MenuItem>
        </Menu>

        <ConfirmationDialog
          open={viewStore.isDeleteAssemblyPromptShown}
          title={`Remove '${selectedName}'?`}
          subheading={'Are you sure you want to remove this item?'}
          onConfirm={this.onConfirmDeleteAssembly}
          onClose={viewStore.toggleDeleteAssemblyPrompt}
        />
        <ConfirmationDialog
          open={viewStore.isDeleteFlowPromptShown}
          title={`Remove '${selectedName}'?`}
          subheading={'Are you sure you want to remove this item?'}
          onConfirm={this.onConfirmDeleteFlow}
          onClose={viewStore.toggleDeleteFlowPrompt}
        />

        <FieldDialog
          open={viewStore.isCreateAssemblyDialogShown}
          title="Create New Group"
          subheading="Please enter a name for the group"
          confirmLabel="Create"
          fullWidth
          maxWidth="xs"
          onConfirm={this.onConfirmCreateAssembly}
          onClose={viewStore.toggleCreateAssemblyDialog}
        />

        <FieldDialog
          open={viewStore.isRenameAssemblyDialogShown}
          title="Rename Assembly"
          confirmLabel="Rename"
          fullWidth
          maxWidth="xs"
          fieldValue={selectedName}
          onConfirm={this.onConfirmRenameAssembly}
          onClose={viewStore.toggleRenameAssemblyDialog}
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
  projectId: PropTypes.string,
  selectedItem: PropTypes.string,
  entityBasePath: PropTypes.string
};

export default compose(
  withStyles(styles1),
  withRouter
)(Assemblies);
