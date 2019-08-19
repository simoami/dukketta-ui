import React from 'react';
import PropTypes from 'prop-types';
import { inject, observer } from 'mobx-react';
import { copy } from 'core/helpers/common';
import { FormattedMessage, injectIntl } from 'react-intl';
import { compose } from 'recompose';
import { withStyles } from '@material-ui/core/styles';
import withMobileDialog from '@material-ui/core/withMobileDialog';

// Components
import Dialog from '@material-ui/core/Dialog';
import DialogContent from '@material-ui/core/DialogContent';
import DialogActions from '@material-ui/core/DialogActions';
import DialogTitle from '@material-ui/core/DialogTitle';
import Button from '@material-ui/core/Button';
import Grid from '@material-ui/core/Grid';
import TextField from '@material-ui/core/TextField';
import CircularProgress from '@material-ui/core/CircularProgress';
import FormLabel from '@material-ui/core/FormLabel/FormLabel';
import Typography from '@material-ui/core/Typography/Typography';
import Divider from '@material-ui/core/Divider/Divider';
import { omit } from 'core/helpers/common';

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
  projectTemplateStore: stores.projectTemplateStore,
  viewStore: stores.viewStore,
  creating: stores.projectTemplateStore.creating,
  updating: stores.projectTemplateStore.updating,
  error: stores.projectTemplateStore.error
});

@inject(mapStateToProps)
@observer
class ProjectTemplateModal extends React.Component {
  state = {
    template: {},
    creating: false,
    updating: false,
    open: false,
    monthPickerAnchorEl: null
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
      const template = Object.assign(
        {},
        copy(nextProps.project, ['name', 'description', 'currency'])
      );
      template.projectId = nextProps.project.id;
      return {
        template,
        open: nextProps.open
      };
    }

    if (
      (prevState.creating && !nextProps.creating) ||
      (prevState.updating && !nextProps.updating)
    ) {
      // transfer a change in creating or updating over to open
      return {
        open: false,
        creating: nextProps.creating,
        updating: nextProps.updating
      };
    }
    if (
      nextProps.open != open ||
      nextProps.creating != prevState.creating ||
      nextProps.updating != prevState.updating
    ) {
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
    if (name === 'startPeriod') {
      const dateString = value
        ? new Date(value.year, value.month, 1).toISOString()
        : '';
      newState.template.startPeriod = dateString.split('T')[0];
    } else {
      newState.template[name] = value;
    }
    this.setState(newState);
  };

  onConfirm = () => {
    this.props.onConfirm(this.state.template);
    this.state = { template: {}, open: false };
  };

  onClose = () => {
    this.props.onClose();
    this.state = { template: {}, open: false };
  };

  render() {
    /* eslint-disable no-unused-vars */
    const { classes, project, open, creating, updating, error } = this.props;

    const {
      template: { id, name, description }
    } = this.state;
    return (
      <Dialog
        open={open}
        modal="true"
        aria-labelledby="add-edit-project-template-dialog"
        onClose={this.onClose}
        {...omit(
          this.props,
          'classes',
          'intl',
          'onClose',
          'onConfirm',
          'projectTemplateStore',
          'viewStore',
          'creating',
          'updating',
          'error'
        )}
      >
        <DialogTitle>Add Project Template</DialogTitle>
        {/*{ error &&*/}
        {/*<NotificationBar type="error" message={ String(error) } effect="scale" />*/}
        {/*}*/}
        <DialogContent>
          <Grid container spacing={3}>
            <React.Fragment>
              <Grid item xs={12}>
                <FormLabel>From Project</FormLabel>
                <Typography variant="body1">
                  {project && project.name}
                </Typography>
              </Grid>
              <Divider className={classes.divider} />
            </React.Fragment>
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                autoFocus
                margin="none"
                label="Template Name"
                placeholder="Give this template a name"
                value={name || ''}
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
                value={description || ''}
                onChange={this.onChange('description')}
              />
            </Grid>
          </Grid>
        </DialogContent>
        <DialogActions>
          <Button color="primary" onClick={this.onClose}>
            <FormattedMessage id="common.actions.cancel" />
          </Button>
          <Button
            variant="contained"
            color="primary"
            onClick={this.onConfirm}
            disabled={creating || updating}
          >
            {creating || updating ? (
              <CircularProgress
                color="inherit"
                size={24}
                className={classes.buttonProgress}
              />
            ) : id ? (
              <FormattedMessage id="common.actions.save" />
            ) : (
              <FormattedMessage id="common.actions.create" />
            )}
          </Button>
        </DialogActions>
      </Dialog>
    );
  }
}

ProjectTemplateModal.propTypes = {
  project: PropTypes.object,
  open: PropTypes.bool,
  onClose: PropTypes.func.isRequired,
  onConfirm: PropTypes.func.isRequired
};

export default compose(
  withStyles(styles),
  injectIntl,
  withMobileDialog()
)(ProjectTemplateModal);
