import React from 'react';
import PropTypes from 'prop-types';
import { inject, observer } from 'mobx-react';
import { omit } from 'core/helpers/common';
import { fieldToTextField } from 'core/helpers/form';
import { FormattedMessage, injectIntl } from 'react-intl';
import { Formik, Form, Field } from 'formik';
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
import MenuItem from '@material-ui/core/MenuItem';
import Typography from '@material-ui/core/Typography';
import MonthField from 'components/MonthField';
import TemplateList from './components/TemplateList';
import { ProjectSchema } from 'core/helpers/validations';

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
  loadProjects: stores.projectStore.getAll,
  createProject: stores.projectStore.create,
  updateProject: stores.projectStore.update,
  error: stores.projectStore.error
});

@inject(mapStateToProps)
@observer
class ProjectModal extends React.Component {
  onSubmit = (values, { setSubmitting }) => {
    const { createProject, updateProject, loadProjects } = this.props;
    (values.id ? updateProject : createProject)(values)
      .then(loadProjects)
      .finally(() => {
        setSubmitting(false);
        this.onClose();
      });
  };

  onClose = () => {
    this.props.onClose();
  };

  onSelectTemplate = setFieldValue => template => {
    if (template && template.data) {
      const data = JSON.parse(atob(template.data));
      setFieldValue('name', data.name);
      setFieldValue('description', data.description);
      setFieldValue('currency', data.currency);
      setFieldValue('templateId', template.id);
    }
  };

  render() {
    const { classes, project, open, intl, ...props } = this.props;

    const initialValues = ProjectSchema.cast(project || {});
    const yearCount = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

    const isNew = !project || !project.id;

    return (
      <Dialog
        open={open}
        modal="true"
        aria-labelledby="add-edit-project-dialog"
        onClose={this.onClose}
        {...omit(
          props,
          'createProject',
          'updateProject',
          'error',
          'intl',
          'onClose',
          'onConfirm',
          'loadProjects'
        )}
      >
        <DialogTitle>
          <FormattedMessage id="projects.addProject.title" />
        </DialogTitle>
        {/*{ error &&*/}
        {/*<NotificationBar type="error" message={ String(error) } effect="scale" />*/}
        {/*}*/}
        <Formik
          initialValues={project || initialValues}
          validationSchema={ProjectSchema}
          onSubmit={this.onSubmit}
        >
          {({ dirty, isValid, isSubmitting, setFieldValue }) => (
            <Form>
              <DialogContent>
                <Grid container spacing={24}>
                  {isNew && (
                    <Grid item xs={12}>
                      <Typography component="p" paragraph>
                        Start from scratch or select a project template
                      </Typography>
                      <TemplateList
                        onSelect={this.onSelectTemplate(setFieldValue)}
                      />
                    </Grid>
                  )}
                  {isNew && (
                    <Grid item xs={12}>
                      <Typography variant="h6" className={classes.sectionTitle}>
                        <FormattedMessage id="projects.addProject.properties.title" />
                      </Typography>
                    </Grid>
                  )}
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
                  <Grid item xs={12} md={6}>
                    <Field name="forecastYears">
                      {props => (
                        <TextField
                          type="number"
                          select
                          fullWidth
                          margin="none"
                          label="Years to forecast"
                          placeholder=""
                          {...fieldToTextField(props)}
                        >
                          {yearCount.map(year => (
                            <MenuItem key={'year-option-' + year} value={year}>
                              <FormattedMessage
                                id="flows.pricing.years.unit"
                                values={{ count: year }}
                              />
                            </MenuItem>
                          ))}
                        </TextField>
                      )}
                    </Field>
                  </Grid>
                  <Grid item xs={12} md={6}>
                    <Field name="startPeriod">
                      {props => (
                        <MonthField
                          fullWidth
                          margin="none"
                          label="Starting Period"
                          {...fieldToTextField(props)}
                          onChange={e =>
                            setFieldValue(
                              'startPeriod',
                              e.target.value ? e.target.value.stringValue : null
                            )
                          }
                        />
                      )}
                    </Field>
                  </Grid>
                  <Grid item xs={12} md={6}>
                    <Field name="currency">
                      {props => (
                        <TextField
                          select
                          fullWidth
                          margin="none"
                          label="Currency"
                          {...fieldToTextField(props)}
                        >
                          <MenuItem value="usd">USD - US Dollars</MenuItem>
                          <MenuItem value="eur">EUR - Euros</MenuItem>
                        </TextField>
                      )}
                    </Field>
                  </Grid>
                </Grid>
              </DialogContent>
              <DialogActions>
                <Button
                  color="primary"
                  onClick={this.onClose}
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
    );
  }
}

ProjectModal.propTypes = {
  project: PropTypes.object,
  open: PropTypes.bool,
  onClose: PropTypes.func.isRequired
};

export default compose(
  withStyles(styles),
  injectIntl,
  withMobileDialog()
)(ProjectModal);
