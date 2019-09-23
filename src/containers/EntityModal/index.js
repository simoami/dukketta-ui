import React from 'react';
import PropTypes from 'prop-types';
import { inject, Observer } from 'mobx-react';
import { compose } from 'recompose';
import { FormattedMessage } from 'react-intl';
import { makeStyles } from '@material-ui/styles';
import { Field, Form, Formik } from 'formik';
import { fieldToTextField, fieldToCheckbox } from 'core/helpers/form';
import { EntitySchema } from 'core/helpers/validations';

// Components
import useMediaQuery from '@material-ui/core/useMediaQuery';
import Dialog from '@material-ui/core/Dialog';
import DialogContent from '@material-ui/core/DialogContent';
import DialogActions from '@material-ui/core/DialogActions';
import DialogTitle from '@material-ui/core/DialogTitle';
import Button from '@material-ui/core/Button';
import Grid from '@material-ui/core/Grid';
import TextField from '@material-ui/core/TextField';
import CircularProgress from '@material-ui/core/CircularProgress';
import Checkbox from '@material-ui/core/Checkbox';
import FormControlLabel from '@material-ui/core/FormControlLabel';
import Typography from '@material-ui/core/Typography';

const useStyles = makeStyles(theme => ({
  buttonProgress: {
    position: 'absolute',
    top: '50%',
    left: '50%',
    marginTop: -12,
    marginLeft: -12
  },
  radioRow: {
    marginTop: theme.spacing(1),
    marginBottom: theme.spacing(1 / 2)
  },
  sectionTitle: {
    marginTop: theme.spacing(2)
  }
}));

const EntityModal = ({
  entity,
  projectId,
  viewStore,
  createEntity,
  updateEntity,
  findEntities,
  ...props
}) => {
  const classes = useStyles();
  const fullscreen = useMediaQuery(theme => theme.breakpoints.down('xs'));

  const onSubmit = (values, { setSubmitting }) => {
    (values.id ? updateEntity : createEntity)(values)
      .then(() => findEntities(values.projectId))
      .finally(() => {
        setSubmitting(false);
        viewStore.toggleCreateEntityDialog();
      });
  };

  const initialValues = EntitySchema.cast(
    entity || { projectId: projectId || '' }
  );
  const isNew = !entity || !entity.id;

  return (
    <Observer>
      {() => (
        <Dialog
          open={viewStore.isCreateEntityDialogShown}
          modal="true"
          fullScreen={fullscreen}
          aria-labelledby="add-edit-entity-dialog"
          onClose={viewStore.toggleCreateEntityDialog}
          {...props}
        >
          <DialogTitle>Add Entity</DialogTitle>
          {/*{ error &&*/}
          {/*<NotificationBar type="error" message={ error } effect="scale" />*/}
          {/*}*/}
          <Formik
            initialValues={initialValues}
            validationSchema={EntitySchema}
            onSubmit={onSubmit}
          >
            {({ dirty, isValid, isSubmitting }) => (
              <Form>
                <DialogContent>
                  <Grid container spacing={3}>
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
                          />
                        )}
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
                  </Grid>
                  {isNew && (
                    <Typography variant="h6" className={classes.sectionTitle}>
                      <FormattedMessage id="common.labels.options" />
                    </Typography>
                  )}
                  {isNew && (
                    <Grid container spacing={3}>
                      <Grid item xs={12} md={6}>
                        <Field name="createDefaultGroup">
                          {props => (
                            <FormControlLabel
                              className={classes.radioRow}
                              value="true"
                              control={<Checkbox {...fieldToCheckbox(props)} />}
                              label={
                                <FormattedMessage id="projects.addEntity.defaultGroup" />
                              }
                            />
                          )}
                        </Field>
                      </Grid>
                    </Grid>
                  )}
                </DialogContent>
                <DialogActions>
                  <Button
                    color="primary"
                    onClick={viewStore.toggleCreateEntityDialog}
                    disabled={isSubmitting}
                  >
                    <FormattedMessage id="common.actions.cancel" />
                  </Button>
                  <Button
                    variant="contained"
                    color="primary"
                    type="submit"
                    disabled={!isValid || !dirty || isSubmitting}
                  >
                    {isSubmitting ? (
                      <CircularProgress
                        color="inherit"
                        size={24}
                        className={classes.buttonProgress}
                      />
                    ) : isNew ? (
                      <FormattedMessage id="common.actions.create" />
                    ) : (
                      <FormattedMessage id="common.actions.save" />
                    )}
                  </Button>
                </DialogActions>
              </Form>
            )}
          </Formik>
        </Dialog>
      )}
    </Observer>
  );
};

EntityModal.propTypes = {
  entity: PropTypes.object,
  projectId: PropTypes.string,
  viewStore: PropTypes.object.isRequired,
  createEntity: PropTypes.func.isRequired,
  updateEntity: PropTypes.func.isRequired,
  findEntities: PropTypes.func.isRequired
};

const mapStateToProps = stores => ({
  findEntities: stores.entityStore.getAllByProjectId,
  createEntity: stores.entityStore.create,
  updateEntity: stores.entityStore.update,
  viewStore: stores.viewStore
});

export default compose(inject(mapStateToProps))(EntityModal);
