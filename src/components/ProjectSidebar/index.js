import React from 'react';
import PropTypes from 'prop-types';
import { compose } from 'recompose';
import { inject, observer } from 'mobx-react';
import { withStyles } from '@material-ui/core/styles';
import { NavLink, withRouter } from 'react-router-dom';

// Components
import Divider from '@material-ui/core/Divider';
import CreateNewFolderIcon from '@material-ui/icons/CreateNewFolder';
import DrawerSection from 'components/Drawer/DrawerSection';
import GroupList from './GroupList';
import EntityList from './EntityList';
import DrawerRow from '../Drawer/DrawerRow';
import VisibilityIcon from '@material-ui/icons/Visibility';
import VisibilityOffIcon from '@material-ui/icons/VisibilityOff';

const styles = theme => ({
  projectRow: {
    display: 'flex',
    alignItems: 'center'
  },
  visibilityIcon: {
    opacity: 0.6,
    marginLeft: theme.spacing(2)
  },
  leftIcon: {
    marginRight: theme.spacing(2)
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

const AdapterNavLink = React.forwardRef((props, ref) => (
  <NavLink innerRef={ref} {...props} />
));
AdapterNavLink.displayName = 'AdapterNavLink';

const mapStateToProps = stores => ({
  project: stores.projectStore.item,
  viewStore: stores.viewStore,
  groupStore: stores.groupStore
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

  loadData = id => {
    this.props.groupStore.getAll(id);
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
    this.props.viewStore.toggleCreateGroupDialog();
  };

  render() {
    const { classes, projectId, entityId, project } = this.props;

    const entitiesActions = [
      { tooltip: 'Add Entity', onClick: this.onAddEntity }
    ];

    const flowActions = [
      { tooltip: 'Add Flow', onClick: this.onAddFlow },
      {
        tooltip: 'Add Group',
        icon: CreateNewFolderIcon,
        onClick: this.onAddGroup
      }
    ];
    return (
      <React.Fragment>
        <DrawerSection title="Project" disableGutters>
          <DrawerRow
            size="small"
            primary={
              <div className={classes.projectRow}>
                <span>{project && project.name}</span>
              </div>
            }
            button
            component={AdapterNavLink}
            action={
              project ? {
                className: classes.visibilityIcon,
                tooltip:
                  project && project.public
                    ? 'This project is public'
                    : 'This project is private',
                component:
                  project && project.public
                    ? VisibilityIcon
                    : VisibilityOffIcon
              } : null
            }
            to={`/projects/${projectId}`}
            onClick={() => {}}
          />
        </DrawerSection>

        <DrawerSection
          title="Entities"
          actions={entitiesActions}
          showActionsOnHover
          disableGutters
        >
          <EntityList projectId={projectId} entityId={entityId} />
        </DrawerSection>

        <DrawerSection
          title="Flows"
          actions={entityId ? flowActions : []}
          showActionsOnHover
          disableGutters
        >
          {entityId && (
            <GroupList
              pressDelay={200}
              projectId={projectId}
              entityId={entityId}
            />
          )}
          {!entityId && (
            <DrawerRow
              size="small"
              secondary="Select an entity to display flows"
            />
          )}

          <Divider className={classes.separation} />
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
