import React, {Component} from 'react';
import {connect} from 'react-redux';
import { projectActions } from 'core/actions';
import {
  Button,
  Dialog,
  DialogContent,
  DialogContentText,
  DialogActions,
  DialogTitle
} from 'material-ui';
import PropTypes from 'prop-types';

class DeleteProjectModal extends Component {

  handleCancel = () => {
    this.props.dispatch(projectActions.deleteClosePrompt());
  };

  handleConfirm = () => {
    const { dispatch, project } = this.props;
    dispatch(projectActions.deleteProject(project)).then(() => {
      dispatch(projectActions.deleteClosePrompt());
    });
  };

  componentWillUpdate(nextProps) {
    if (nextProps.project) {
      this.project = nextProps.project;
    }
  }

  render() {
    const { project } = this.props;
    const open = !!project;
    return (
      <Dialog
        open={open}
        onClose={this.handleDeleteProjectClose}
        aria-labelledby="alert-dialog-title"
        aria-describedby="alert-dialog-description"
      >
        <DialogTitle>{`Delete '${this.project && this.project.name}'?`}</DialogTitle>
        <DialogContent>
          <DialogContentText>
            Are you sure you want to delete this project?
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={this.handleCancel} color="primary">No</Button>
          <Button onClick={this.handleConfirm} color="primary" autoFocus>Yes</Button>
        </DialogActions>
      </Dialog>
    );
  }
}

DeleteProjectModal.propTypes = {
  project: PropTypes.object
};

export default connect(null)(DeleteProjectModal);
