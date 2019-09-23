import React from 'react';
import PropTypes from 'prop-types';
import { inject, Observer } from 'mobx-react';
import { compose } from 'recompose';
import { FormattedMessage, injectIntl } from 'react-intl';
import { Formik, Form, Field } from 'formik';
import { fieldToTextField } from 'core/helpers/form';
import { makeStyles } from '@material-ui/styles';
import useMediaQuery from '@material-ui/core/useMediaQuery';
import { ProjectTemplateSchema } from 'core/helpers/validations';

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

const useStyles = makeStyles(() => ({
  buttonProgress: {
    position: 'absolute',
    top: '50%',
    left: '50%',
    marginTop: -12,
    marginLeft: -12
  }
}));

const ProjectTemplateModal = ({
  project,
  open,
  intl,
  createProjectTemplate,
  updateProjectTemplate,
  onClose,
  ...props
}) => {
  const classes = useStyles();
  const fullscreen = useMediaQuery(theme => theme.breakpoints.down('xs'));
  // const [template, setTemplate] = useState({});
  // state = {
  //   template: {},
  //   busy: false,
  //   open: false,
  //   monthPickerAnchorEl: null
  // };

  // componentDidUpdate() {
  //   if (this.props.open && !this.state.open) {
  //     this.onClose();
  //   }
  // }

  // static getDerivedStateFromProps(nextProps, prevState) {
  //   const open = !!(prevState && prevState.open);
  //   if (nextProps.open && !open) {
  //     // just opening dialog, so copy attributes from passed external prop
  //     const template = Object.assign(
  //       {},
  //       copy(nextProps.project, ['name', 'description', 'currency'])
  //     );
  //     template.projectId = nextProps.project.id;
  //     return {
  //       template,
  //       open: nextProps.open
  //     };
  //   }

  //   if (
  //     (prevState.busy && !nextProps.busy) ||
  //     (prevState.busy && !nextProps.busy)
  //   ) {
  //     // transfer a change in busy over to open
  //     return {
  //       open: false,
  //       busy: nextProps.busy
  //     };
  //   }
  //   if (
  //     nextProps.open != open ||
  //     nextProps.busy != prevState.busy ||
  //     nextProps.busy != prevState.busy
  //   ) {
  //     // case when open is set to false
  //     return {
  //       open: nextProps.open,
  //       busy: nextProps.busy
  //     };
  //   }
  //   return null;
  // }

  // const onChangeFn = name => ({ target: { value } }) => {
  //   const newState = Object.assign({}, this.state);
  //   if (name === 'startPeriod') {
  //     const dateString = value
  //       ? new Date(value.year, value.month, 1).toISOString()
  //       : '';
  //     newState.template.startPeriod = dateString.split('T')[0];
  //   } else {
  //     newState.template[name] = value;
  //   }
  //   this.setState(newState);
  // };

  // const onConfirmFn = () => {
  //   onConfirm && onConfirm(template);
  //   setTemplate({});
  //   // TODO setState open: false
  // };

  const onSubmit = (values, { setSubmitting }) => {
    (values.id ? updateProjectTemplate : createProjectTemplate)(values).finally(
      () => {
        setSubmitting(false);
        onClose();
      }
    );
  };

  const initialValues = ProjectTemplateSchema.cast(
    project
      ? {
        name: `${project.name} template`,
        description: project.description,
        projectId: project.id
      }
      : {}
  );
  const isNew = true;

  return (
    <Observer>
      {() => (
        <Dialog
          open={open}
          modal="true"
          fullScreen={fullscreen}
          aria-labelledby="add-edit-project-template-dialog"
          onClose={onClose}
          {...props}
        >
          <DialogTitle>Add Project Template</DialogTitle>
          {/*{ error &&*/}
          {/*<NotificationBar type="error" message={ String(error) } effect="scale" />*/}
          {/*}*/}
          <Formik
            initialValues={initialValues}
            isInitialValid={true}
            validationSchema={ProjectTemplateSchema}
            onSubmit={onSubmit}
          >
            {({ isValid, isSubmitting }) => (
              <Form>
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
                      <Field name="name">
                        {props => (
                          <TextField
                            fullWidth
                            autoFocus
                            margin="none"
                            label={<FormattedMessage id="common.labels.name" />}
                            placeholder={intl.formatMessage({
                              id: 'common.instructions.provideName'
                            })}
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
                            label={
                              <FormattedMessage id="common.labels.description" />
                            }
                            placeholder={intl.formatMessage({
                              id: 'common.instructions.provideDescription'
                            })}
                            {...fieldToTextField(props)}
                          />
                        )}
                      </Field>
                    </Grid>
                  </Grid>
                </DialogContent>
                <DialogActions>
                  <Button
                    color="primary"
                    onClick={onClose}
                    disabled={isSubmitting}
                  >
                    <FormattedMessage id="common.actions.cancel" />
                  </Button>
                  <Button
                    variant="contained"
                    color="primary"
                    type="submit"
                    disabled={!isValid || isSubmitting}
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

ProjectTemplateModal.propTypes = {
  project: PropTypes.object,
  open: PropTypes.bool,
  createProjectTemplate: PropTypes.func,
  updateProjectTemplate: PropTypes.func,
  onClose: PropTypes.func.isRequired
};

const mapStateToProps = stores => ({
  createProjectTemplate: stores.projectTemplateStore.create,
  updateProjectTemplate: stores.projectTemplateStore.update,
  error: stores.projectTemplateStore.error
});

export default compose(
  injectIntl,
  inject(mapStateToProps)
)(ProjectTemplateModal);
