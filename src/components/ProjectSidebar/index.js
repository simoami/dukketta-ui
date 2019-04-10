import React   from 'react';
import PropTypes              from 'prop-types';
import { compose }            from 'recompose';
import { inject, observer }   from 'mobx-react';
import { withStyles }         from '@material-ui/core/styles';
import { NavLink, withRouter} from 'react-router-dom';

// Components
import Divider                from '@material-ui/core/Divider';
import FieldDialog            from 'components/FieldDialog';
import CreateNewFolderIcon from '@material-ui/icons/CreateNewFolder';
import DrawerSection from 'components/Drawer/DrawerSection';
import AssemblyList from './AssemblyList';
import EntityList from './EntityList';
import DrawerRow from '../Drawer/DrawerRow';

const styles = theme => ({
  leftIcon: {
    marginRight: theme.spacing.unit * 2
  },
  separation: {
    marginTop: 6,
    marginBottom: 6
  },
  iconButton: {
    display: 'flex',
    alignItems: 'center',
    '& .icon-circle': {
      marginRight: 8
    },
    '& svg': {
      color: theme.palette.primary.main
    },
    '& button': {
      textTransform: 'none',
      fontWeight: 400,
      margin: '0.1rem 0',
      paddingLeft: 5,
      paddingRight: 5,
      fontSize: '0.75rem',
      display: 'flex',
      justifyContent: 'flex-start'
    }
  }
});

const mapStateToProps = stores => ({
  project: stores.projectStore.item,
  viewStore: stores.viewStore,
  assemblyStore: stores.assemblyStore,
  flowStore: stores.flowStore,
  loading: stores.assemblyStore.loading,
  selectedItem: stores.viewStore.selected
});

@inject(mapStateToProps)
@observer
class ProjectSidebar extends React.Component {

  componentDidMount() {
    const { entityId } = this.props;
    if (entityId) {
      this.loadData(entityId);
    }
  }

  componentDidUpdate(prevProps) {

    const { entityId } = this.props;
    if (entityId && entityId !== prevProps.entityId) {
      this.loadData(entityId);
    }
  }

  loadData = (id) => {
    this.props.assemblyStore.getAll(id);
  };

  onAddEntity = () => {
    this.props.viewStore.setSelected(null);
    this.props.viewStore.toggleCreateEntityDialog();
  };

  onAddFlow = () => {
    this.props.viewStore.setSelected(null);
    this.props.viewStore.toggleCreateFlowDialog();
  };

  onAddGroup = () => {
    this.props.viewStore.toggleCreateAssemblyDialog();
  };

  onConfirmCreateAssembly = name => {
    const { entityId, projectId } = this.props;
    this.props.assemblyStore.create({
      name,
      entityId,
      projectId
    });
  };

  render() {

    const {
      classes,
      viewStore,
      projectId,
      entityId,
      project
    } = this.props;

    const entitiesActions = [
      { tooltip: 'Add Entity', onClick: this.onAddEntity }
    ];

    const flowActions = [
      { tooltip: 'Add Flow', onClick: this.onAddFlow },
      { tooltip: 'Add Group', icon: CreateNewFolderIcon, onClick: this.onAddGroup }
    ];
    return (
      <React.Fragment>
        <DrawerSection title="Project" disableGutters>
          <DrawerRow
            primary={project && project.name}
            button
            component={NavLink}
            to={`/projects/${projectId}`}
            onClick={() => {}}
          />
        </DrawerSection>

        <DrawerSection title="Entities" actions={entitiesActions} showActionsOnHover disableGutters>
          <EntityList
            projectId={projectId}
            entityId={entityId}
          />
        </DrawerSection>

        <DrawerSection title="Flows" actions={flowActions} showActionsOnHover disableGutters>
          {entityId &&
          <AssemblyList
            pressDelay={200}
            projectId={projectId}
            entityId={entityId}
          />
          }
          {!entityId && <DrawerRow secondary="Select an Entity to display flows" />}

          <Divider className={classes.separation} />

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
        </DrawerSection>
      </React.Fragment>
    );
  }
}

ProjectSidebar.propTypes = {
  classes: PropTypes.object.isRequired,
  entity: PropTypes.object,
  entityId: PropTypes.string,
  projectId: PropTypes.string
};

export default compose(
  withStyles(styles),
  withRouter
)(ProjectSidebar);
