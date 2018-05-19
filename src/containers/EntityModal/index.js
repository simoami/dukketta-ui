import React                  from 'react';
import PropTypes              from 'prop-types';
import { inject, observer }   from 'mobx-react';
import { withStyles }         from '@material-ui/core/styles';
import { copy }               from 'core/helpers/common';

// Components
import Dialog                 from '@material-ui/core/Dialog'
import DialogContent          from '@material-ui/core/DialogContent';
import DialogActions          from '@material-ui/core/DialogActions';
import DialogTitle            from '@material-ui/core/DialogTitle';
import Button                 from '@material-ui/core/Button';
import Grid                   from '@material-ui/core/Grid';
import TextField              from '@material-ui/core/TextField';
import MenuItem               from '@material-ui/core/MenuItem';
import CircularProgress       from '@material-ui/core/CircularProgress';
import NotificationBar        from 'components/NotificationBar'

const entityTypes = [
  {
    value: 'product',
    label: 'Product'
  },
  {
    value: 'service',
    label: 'Service'
  },
  {
    value: 'other',
    label: 'Other'
  }
];

const styles = () => ({
  buttonProgress: {
    position: 'absolute',
    top: '50%',
    left: '50%',
    marginTop: -12,
    marginLeft: -12
  }
});

const mapStateToProps = stores => ({
  projectStore: stores.projectStore,
  entityStore: stores.entityStore,
  viewStore: stores.viewStore,
  creating: stores.entityStore.creating,
  updating: stores.entityStore.updating,
  error: stores.entityStore.error
});

@inject(mapStateToProps)
@observer
class EntityModal extends React.Component {

  state = {
    entity: {},
    open: false
  };

  static getDerivedStateFromProps(nextProps, prevState) {

    const open = !!(prevState && prevState.open);
    if (nextProps.open && !open) {
      const entity = Object.assign({type: 'product'},
        copy(nextProps.entity, ['id', 'name', 'description', 'type', 'projectId', 'userId'])
      );

      return {
        entity,
        open: nextProps.open
      };
    }
    if (nextProps.open != open) {
      return {
        open: nextProps.open
      };
    }
    return null;
  }


  onChange = name => ({ target: { value } }) => {
    const newState = Object.assign({}, this.state);
    newState.entity[name] = value;
    this.setState(newState);
  };

  onConfirm = () => {
    this.props.onConfirm(this.state.entity);
    this.onClose();
  };

  onClose = () => {
    this.props.onClose();
    this.state = { entity: {}, open: false };
  };

  render() {

    /* eslint-disable no-unused-vars */
    const {
      classes,
      entity,
      open,
      creating,
      updating,
      error,
      onClose,
      onConfirm,
      projectStore,
      entityStore,
      viewStore,
      ...props
    } = this.props;
    const { entity: { id, name, description, projectId, type } } = this.state;
    const projects = projectStore.items;

    return (
      <Dialog
        open={open}
        modal="true"
        aria-labelledby="add-edit-entity-dialog"
        onClose={this.onClose}
        {...props}
      >
        <DialogTitle>Add Entity</DialogTitle>
        { error &&
        <NotificationBar type="error" message={ error } effect="scale" />
        }
        <DialogContent>
          <Grid container spacing={24}>
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                autoFocus
                margin="none"
                label="Name"
                placeholder="Give the entity a name"
                value={ name || '' }
                onChange={this.onChange('name')}
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                multiline
                rowsMax={4}
                margin="none"
                label="Summary"
                placeholder="Optionally give a summary"
                // InputLabelProps={{ shrink: true }}
                value={ description || '' }
                onChange={this.onChange('description')}
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                select
                margin="none"
                label="Type"
                placeholder="Select the type"
                InputLabelProps={{ shrink: true }}
                value={ type || 'product' }
                onChange={this.onChange('type')}
              >
                {entityTypes.map(option => (
                  <MenuItem key={option.value} value={option.value}>
                    {option.label}
                  </MenuItem>
                ))}
              </TextField>
            </Grid>
            { !entity &&
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                width={150}
                select
                margin="none"
                label="Project"
                placeholder="Select a project"
                InputLabelProps={{shrink: true}}
                value={projectId || ''}
                onChange={this.onChange('projectId')}
              >
                {projects.map(option => (
                  <MenuItem key={option.id} value={option.id}>
                    {option.name}
                  </MenuItem>
                ))}
              </TextField>
            </Grid>
            }
          </Grid>
        </DialogContent>
        <DialogActions>
          <Button color="primary" onClick={this.onClose}>Cancel</Button>
          <Button variant="raised" color="primary" onClick={this.onConfirm}>
            { creating || updating ?
              <CircularProgress size={24} className={classes.buttonProgress} /> :
              id ? 'Update' : 'Create'
            }
          </Button>
        </DialogActions>
      </Dialog>
    );
  }
}

EntityModal.propTypes = {
  entity: PropTypes.object,
  open: PropTypes.bool,
  onClose: PropTypes.func.isRequired,
  onConfirm: PropTypes.func.isRequired
};

export default withStyles(styles)(EntityModal);
