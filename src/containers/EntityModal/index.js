import React                  from 'react';
import PropTypes              from 'prop-types';
import { inject, observer }   from 'mobx-react';
import { FormattedMessage }   from 'react-intl';
import { withStyles }         from '@material-ui/core/styles';
import {Field, Form, Formik}  from 'formik';
import { fieldToTextField, fieldToCheckbox } from 'core/helpers/form';
import { EntitySchema }      from 'core/helpers/validations';
import { omit } from 'core/helpers/common';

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
  getAllProjects: stores.projectStore.getAll,
  findEntities: stores.entityStore.getAllByProjectId,
  createEntity: stores.entityStore.create,
  updateEntity: stores.entityStore.update,
  projects: stores.projectStore.items,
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

  componentDidMount() {

    this.loadData();
  }

  loadData = () => {

    this.props.getAllProjects();
  };

  onSubmit = (values, { setSubmitting }) => {
    const { createEntity, updateEntity, findEntities, viewStore } = this.props;
    (values.id ? updateEntity : createEntity)(values)
      .then(() => findEntities(values.projectId))
      .finally(
        () => {
          setSubmitting(false);
          viewStore.toggleCreateEntityDialog();
        }
      );
  };

  onClose = () => {
    this.props.onClose();
  };

  render() {

    /* eslint-disable no-unused-vars */
    const {
      classes,
      entity,
      projects,
      projectId,
      open,
      creating,
      updating,
      error,
      onClose,
      projectStore,
      viewStore,
      ...props
    } = this.props;

    const initialValues =  EntitySchema.cast(entity || { projectId: projectId || '' });
    const isNew = !entity || !entity.id;

    return (
      <Dialog
        open={viewStore.isCreateEntityDialogShown}
        modal="true"
        aria-labelledby="add-edit-entity-dialog"
        onClose={viewStore.toggleCreateEntityDialog}
        {...omit(props, 'getAllProjects', 'createEntity', 'updateEntity', 'findEntities')}
      >
        <DialogTitle>Add Entity</DialogTitle>
        {/*{ error &&*/}
        {/*<NotificationBar type="error" message={ error } effect="scale" />*/}
        {/*}*/}
        <Formik
          initialValues={initialValues}
          validationSchema={EntitySchema}
          onSubmit={this.onSubmit}
        >
          {({ dirty, isValid, isSubmitting }) => (
            <Form>
              <DialogContent>
                <Grid container spacing={24}>
                  <Grid item xs={12} md={6}>
                    <Field name="name">
                      {props => (
                        <TextField
                          fullWidth
                          autoFocus
                          margin="none"
                          label="Name"
                          placeholder="Give the entity a name"
                          {...fieldToTextField(props)}
                        />)
                      }
                    </Field>
                  </Grid>
                  <Grid item xs={12} md={6}>
                    <Field name="description">
                      {props => (
                        <TextField
                          fullWidth
                          multiline
                          rowsMax={4}
                          margin="none"
                          label="Description"
                          placeholder="Optionally give a description"
                          {...fieldToTextField(props)}
                        />
                      )}
                    </Field>
                  </Grid>
                  <Grid item xs={12} md={6}>
                    <Field name="projectId">
                      {props => (
                        <TextField
                          select
                          fullWidth
                          margin="none"
                          label="Project"
                          placeholder="Select a project"
                          {...fieldToTextField(props)}
                        >
                          {projects.map(option => (
                            <MenuItem key={'project-list-' + option.id} value={option.id}>
                              {option.name}
                            </MenuItem>
                          ))}
                        </TextField>
                      )}
                    </Field>
                  </Grid>
                </Grid>
                {isNew &&
                <Typography variant="h6" className={classes.sectionTitle}>
                  <FormattedMessage id="common.labels.options" />
                </Typography>
                }
                {isNew &&
                  <Grid container spacing={24}>
                    <Grid item xs={12} md={6}>
                      <Field name="createDefaultAssembly">
                        {props => (

                          <FormControlLabel
                            className={classes.radioRow}
                            value="true"
                            control={
                              <Checkbox {...fieldToCheckbox(props)} />
                            }
                            label={<FormattedMessage id="projects.addEntity.defaultAssembly" />} />
                        )}
                      </Field>
                    </Grid>
                  </Grid>
                }
              </DialogContent>
              <DialogActions>
                <Button color="primary" onClick={viewStore.toggleCreateEntityDialog} disabled={isSubmitting}>
                  <FormattedMessage id="common.actions.cancel" />
                </Button>
                <Button variant="contained" color="primary" type="submit" disabled={!isValid || !dirty || isSubmitting}>
                  { isSubmitting ?
                    <CircularProgress color="inherit" size={24} className={classes.buttonProgress} /> :
                    isNew ? <FormattedMessage id="common.actions.create" /> : <FormattedMessage id="common.actions.save" />
                  }
                </Button>
              </DialogActions>
            </Form>
          )}
        </Formik>
      </Dialog>
    );
  }
}

EntityModal.propTypes = {
  entity: PropTypes.object,
  projectId: PropTypes.string
};

export default withStyles(styles)(EntityModal);
