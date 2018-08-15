import React                  from 'react';
import PropTypes              from 'prop-types';
import { inject, observer }   from 'mobx-react';
import { FormattedMessage }   from 'react-intl';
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
import Checkbox               from '@material-ui/core/Checkbox';
import FormControlLabel       from '@material-ui/core/FormControlLabel';
import Typography             from '@material-ui/core/Typography';
import NotificationBar        from 'components/NotificationBar'

const styles = theme => ({
  buttonProgress: {
    position: 'absolute',
    top: '50%',
    left: '50%',
    marginTop: -12,
    marginLeft: -12
  },
  radioRow: {
    marginTop: theme.spacing.unit,
    marginBottom: theme.spacing.unit / 2
  },
  sectionTitle: {
    marginTop: theme.spacing.unit * 2
  }
});

const mapStateToProps = stores => ({
  projectStore: stores.projectStore,
  viewStore: stores.viewStore,
  creating: stores.entityStore.creating,
  updating: stores.entityStore.updating,
  error: stores.entityStore.error
});

@inject(mapStateToProps)
@observer
class EntityModal extends React.Component {

  state = {
    entity: { createDefaultAssembly: true },
    creating: false,
    updating: false,
    open: false
  };

  componentDidUpdate() {

    if (this.props.open && !this.state.open) {
      this.onClose();
    }
  }

  static getDerivedStateFromProps(nextProps, prevState) {

    const open = !!(prevState && prevState.open);
    if (nextProps.open && !open) {
      // just opening dialog, so copy attributes from passed external prop
      const entity = Object.assign({type: 'product', createDefaultAssembly: true},
        copy(nextProps.entity, ['id', 'name', 'description', 'projectId', 'userId'])
      );
      return {
        entity,
        open: nextProps.open
      };
    }

    if ((prevState.creating && !nextProps.creating) || (prevState.updating && !nextProps.updating)) {
      // transfer a change in creating or updating over to open
      return {
        open: false,
        creating: nextProps.creating,
        updating: nextProps.updating
      };
    }
    if (nextProps.open != open || nextProps.creating != prevState.creating || nextProps.updating != prevState.updating) {
      // case when open is set to false
      return {
        open: nextProps.open,
        creating: nextProps.creating,
        updating: nextProps.updating
      };
    }
    return null;
  }


  onChange = name => ({ target: { value } }, checked) => {
    const newState = Object.assign({}, this.state);
    if (name === 'createDefaultAssembly') {
      newState.entity[name] = checked;
    } else {
      newState.entity[name] = value;
    }
    this.setState(newState);
  };

  onConfirm = () => {
    this.props.onConfirm(this.state.entity);
    this.state = { entity: {}, open: false };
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
      viewStore,
      ...props
    } = this.props;
    const { entity: { id, name, description, projectId, createDefaultAssembly} } = this.state;
    const projects = projectStore.items;

    return (
      <Dialog
        open={Boolean(open)}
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
                label="Description"
                placeholder="Optionally give a description"
                // InputLabelProps={{ shrink: true }}
                value={ description || '' }
                onChange={this.onChange('description')}
              />
            </Grid>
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
                disabled={!!id}
                onChange={this.onChange('projectId')}
              >
                {projects.map(option => (
                  <MenuItem key={option.id} value={option.id}>
                    {option.name}
                  </MenuItem>
                ))}
              </TextField>
            </Grid>
          </Grid>
          {!id &&
          <Typography variant="display1" className={classes.sectionTitle}>
            <FormattedMessage id="common.labels.options" />
          </Typography>
          }
          {!id &&
            <Grid container spacing={24}>
              <Grid item xs={12} md={6}>
                <FormControlLabel className={classes.radioRow} value="true" control={<Checkbox
                  checked={createDefaultAssembly}
                  onChange={this.onChange('createDefaultAssembly')}
                />} label={<FormattedMessage id="projects.addEntity.defaultAssembly" />} />
              </Grid>
            </Grid>
          }
        </DialogContent>
        <DialogActions>
          <Button color="primary" onClick={this.onClose}>
            <FormattedMessage id="common.actions.cancel" />
          </Button>
          <Button variant="contained" color="primary" onClick={this.onConfirm} disabled={creating || updating}>
            { creating || updating ?
              <CircularProgress color="inherit" size={24} className={classes.buttonProgress} /> :
              id ? <FormattedMessage id="common.actions.save" /> : <FormattedMessage id="common.actions.create" />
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
