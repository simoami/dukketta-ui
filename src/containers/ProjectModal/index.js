import React                  from 'react';
import PropTypes              from 'prop-types';
import { inject, observer }   from 'mobx-react';
import { withStyles }         from '@material-ui/core/styles';
import { copy }               from 'core/helpers/common';
import { FormattedMessage }   from 'react-intl';

// Components
import Dialog                 from '@material-ui/core/Dialog';
import DialogContent          from '@material-ui/core/DialogContent';
import DialogActions          from '@material-ui/core/DialogActions';
import DialogTitle            from '@material-ui/core/DialogTitle';
import Button                 from '@material-ui/core/Button';
import Grid                   from '@material-ui/core/Grid';
import TextField              from '@material-ui/core/TextField';
import CircularProgress       from '@material-ui/core/CircularProgress';
import MenuItem               from '@material-ui/core/MenuItem';
import NotificationBar        from 'components/NotificationBar';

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
  viewStore: stores.viewStore,
  creating: stores.projectStore.creating,
  updating: stores.projectStore.updating,
  error: stores.projectStore.error
});

@inject(mapStateToProps)
@observer
class ProjectModal extends React.Component {

  state = {
    project: {},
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
      const project = Object.assign({},
        copy(nextProps.project, ['id', 'name', 'description', 'year', 'currency', 'userId'])
      );
      if (!project.id) {
        project.year = (new Date).getFullYear() + 1; // default to next year
        project.currency = 'usd';
      }
      return {
        project,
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

  onChange = name => ({ target: { value } }) => {
    const newState = Object.assign({}, this.state);
    newState.project[name] = value;
    this.setState(newState);
  };

  onConfirm = () => {
    this.props.onConfirm(this.state.project);
    this.state = { project: {}, open: false };
  };

  onClose = () => {
    this.props.onClose();
    this.state = { project: {}, open: false };
  };

  render() {

    /* eslint-disable no-unused-vars */
    const {
      classes,
      project,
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

    const { project: { id, name, description, year, currency } } = this.state;

    return (
      <Dialog
        open={open}
        modal="true"
        aria-labelledby="add-edit-project-dialog"
        onClose={this.onClose}
        {...props}
      >
        <DialogTitle>Add Project</DialogTitle>
        { error &&
        <NotificationBar type="error" message={ String(error) } effect="scale" />
        }
        <DialogContent>
          <Grid container spacing={24}>
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                autoFocus
                margin="none"
                label="Name"
                placeholder="Give the project a name"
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
                type="number"
                margin="none"
                label="Starting Year"
                value={ year || '' }
                onChange={this.onChange('year')}
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField
                select
                fullWidth
                margin="none"
                label="Currency"
                value={ currency || '' }
                onChange={this.onChange('currency')}
              >
                <MenuItem value="usd">US Dollars</MenuItem>
                <MenuItem value="eur">Euro</MenuItem>
              </TextField>
            </Grid>
          </Grid>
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

ProjectModal.propTypes = {
  project: PropTypes.object,
  open: PropTypes.bool,
  onClose: PropTypes.func.isRequired,
  onConfirm: PropTypes.func.isRequired
};

export default withStyles(styles)(ProjectModal);
