import React, { useEffect } from 'react';
import PropTypes from 'prop-types';
import { compose } from 'recompose';
import { inject, Observer } from 'mobx-react';
import { makeStyles } from '@material-ui/styles';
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

const useStyles = makeStyles(theme => ({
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
}));

const AdapterNavLink = React.forwardRef((props, ref) => (
  <NavLink innerRef={ref} {...props} />
));
AdapterNavLink.displayName = 'AdapterNavLink';

const ProjectSidebar = ({
  entityId,
  projectId,
  project,
  groupStore,
  viewStore
}) => {
  const classes = useStyles();

  useEffect(() => {
    loadData(entityId);
  }, [entityId]);

  const loadData = id => {
    id && groupStore.getAll(id);
  };

  const onAddEntity = () => {
    viewStore.setSelected(null);
    viewStore.toggleCreateEntityDialog();
  };

  const onAddFlow = () => {
    viewStore.setSelected(null);
    viewStore.toggleCreateFlowDialog();
  };

  const onAddGroup = () => {
    viewStore.toggleCreateGroupDialog();
  };

  const entitiesActions = [{ tooltip: 'Add Entity', onClick: onAddEntity }];

  const flowActions = [
    { tooltip: 'Add Flow', onClick: onAddFlow },
    {
      tooltip: 'Add Group',
      icon: CreateNewFolderIcon,
      onClick: onAddGroup
    }
  ];

  return (
    <Observer>
      {() => (
        <>
          <DrawerSection title="Project" disableGutters>
            <DrawerRow
              primary={
                <div className={classes.projectRow}>
                  <span>{project && project.name}</span>
                </div>
              }
              button
              component={AdapterNavLink}
              action={
                project
                  ? {
                    className: classes.visibilityIcon,
                    tooltip:
                      project && project.public
                        ? 'This project is public'
                        : 'This project is private',
                    component:
                      project && project.public
                        ? VisibilityIcon
                        : VisibilityOffIcon
                  }
                  : null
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
              <DrawerRow secondary="Select an Entity to display flows" />
            )}

            <Divider className={classes.separation} />
          </DrawerSection>
        </>
      )}
    </Observer>
  );
};

ProjectSidebar.propTypes = {
  project: PropTypes.object,
  entityId: PropTypes.string,
  projectId: PropTypes.string
};

const mapStateToProps = stores => ({
  project: stores.projectStore.item,
  viewStore: stores.viewStore,
  groupStore: stores.groupStore
});

export default compose(
  inject(mapStateToProps),
  withRouter
)(ProjectSidebar);
