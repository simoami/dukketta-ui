import React   from 'react';
import PropTypes              from 'prop-types';
import { compose }            from 'recompose';
import { inject, observer }   from 'mobx-react';
import { withStyles }         from '@material-ui/core/styles';
import { withRouter } from 'react-router-dom';

// Components
import Divider                from '@material-ui/core/Divider';
import FieldDialog            from 'components/FieldDialog';
import Button                 from '@material-ui/core/Button';
import FlareIcon from '@material-ui/icons/Flare';
import CreateNewFolderIcon from '@material-ui/icons/CreateNewFolder';
import AssemblyList from './AssemblyList';

/* component styles */
import { styles } from './styles.scss';

const styles1 = theme => ({
  leftIcon: {
    marginRight: theme.spacing.unit * 2
  }
});

const mapStateToProps = stores => ({
  viewStore: stores.viewStore,
  assemblyStore: stores.assemblyStore,
  flowStore: stores.flowStore,
  loading: stores.assemblyStore.loading,
  selectedItem: stores.viewStore.selected
});

@inject(mapStateToProps)
@observer
class Assemblies extends React.Component {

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
      entityBasePath,
      viewStore,
      projectId,
      entityId
    } = this.props;

    return (
      <div className={styles}>

        <AssemblyList
          pressDelay={200}
          projectId={projectId}
          entityId={entityId}
          entityBasePath={entityBasePath}
        />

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

      </div>
    );
  }
}

Assemblies.propTypes = {
  classes: PropTypes.object.isRequired,
  entity: PropTypes.object,
  entityId: PropTypes.string,
  projectId: PropTypes.string,
  entityBasePath: PropTypes.string
};

export default compose(
  withStyles(styles1),
  withRouter
)(Assemblies);
