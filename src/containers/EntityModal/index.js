import React                  from 'react';
import PropTypes              from 'prop-types';
import { inject, observer }   from 'mobx-react';
import { withStyles }         from '@material-ui/core/styles';

// Components
import Dialog                           from '@material-ui/core/Dialog'
import DialogContent                    from '@material-ui/core/DialogContent';
import DialogActions                    from '@material-ui/core/DialogActions';
import DialogTitle                      from '@material-ui/core/DialogTitle';
import Button                 from '@material-ui/core/Button';
import Grid                   from '@material-ui/core/Grid';
import TextField              from '@material-ui/core/TextField';
import MenuItem               from '@material-ui/core/MenuItem';
import CircularProgress       from '@material-ui/core/CircularProgress';
import NotificationBar from 'components/NotificationBar'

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
  creating: stores.entityStore.creating,
  error: stores.entityStore.error
});

@inject(mapStateToProps)
@observer
class EntityModal extends React.Component {

  state = {
    name: '',
    description: '',
    projectId: '',
    type: 'product'
  };

  componentWillReceiveProps(props) {
    if (!this.props.open && props.open) {
      props.entityStore.clear();
      if (props.entity) {
        const { name, description, project, type = 'product' } = props.entity || {};
        this.setState({ name, description, projectId: project ? project.id : this.getFirstProject(), type });
      } else {
        this.setState({ projectId: this.getFirstProject() });
      }
    }
    if (this.props.creating && !props.creating && !props.error) {
      this.props.onConfirm(this.state);
    }
  }

  onChange = name => ({ target }) => {
    this.setState({
      [name]: target.value
    });
  };

  getFirstProject = () => {
    const items = this.props.projectStore.items;
    return items.length ? items[0].id : '';
  };

  onConfirm = () => {
    this.props.onConfirm(this.state);
    this.onClose();
  };

  onClose = () => {
    this.props.onClose();
    this.setState({ name: '', description: '', projectId: '', type: '' });
  };

  render() {

    /* eslint-disable no-unused-vars */
    const {
      classes,
      entity,
      open,
      creating,
      error,
      onClose,
      onConfirm,
      projectStore,
      entityStore,
      ...props
    } = this.props;
    const { name, description, projectId, type } = this.state;
    const projects = projectStore.items;

    return (
      <Dialog
        open={open}
        modal="true"
        aria-labelledby="add-entity-dialog"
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
            {!creating ? 'Create' : <CircularProgress size={24} className={classes.buttonProgress} />}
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
