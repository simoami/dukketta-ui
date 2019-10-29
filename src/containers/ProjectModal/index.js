import React from 'react'
import PropTypes from 'prop-types'
import { inject, Observer } from 'mobx-react'
import { numberRange, omit } from 'core/helpers/common'
import { fieldToTextField, fieldToCheckbox } from 'core/helpers/form'
import { FormattedMessage, FormattedDate, injectIntl } from 'react-intl'
import { Formik, Form, Field } from 'formik'
import { compose } from 'recompose'
import { makeStyles } from '@material-ui/styles'
import useMediaQuery from '@material-ui/core/useMediaQuery'
// Components
import Dialog from '@material-ui/core/Dialog'
import DialogContent from '@material-ui/core/DialogContent'
import DialogActions from '@material-ui/core/DialogActions'
import DialogTitle from '@material-ui/core/DialogTitle'
import Button from '@material-ui/core/Button'
import Grid from '@material-ui/core/Grid'
import TextField from '@material-ui/core/TextField'
import Checkbox from '@material-ui/core/Checkbox'
import FormControlLabel from '@material-ui/core/FormControlLabel'
import CircularProgress from '@material-ui/core/CircularProgress'
import MenuItem from '@material-ui/core/MenuItem'
import Typography from '@material-ui/core/Typography'
import MonthField from 'components/MonthField'
import { ProjectSchema } from 'core/helpers/validations'
import TemplateList from './components/TemplateList'

const useStyles = makeStyles(theme => ({
  buttonProgress: {
    position: 'absolute',
    top: '50%',
    left: '50%',
    marginTop: -12,
    marginLeft: -12,
  },
  radioRow: {
    marginTop: theme.spacing(1),
    marginBottom: theme.spacing(1 / 2),
  },
}))

const ProjectModal = ({
  project,
  open,
  intl,
  onClose,
  createProject,
  updateProject,
  loadProjects,
  ...props
}) => {
  const classes = useStyles()
  const fullscreen = useMediaQuery(theme => theme.breakpoints.down('xs'))
  const onSubmit = (values, { setSubmitting }) => {
    (values.id ? updateProject : createProject)(values)
      .then(loadProjects)
      .finally(() => {
        setSubmitting(false)
        onClose()
      })
  }

  const onSelectTemplate = setFieldValue => template => {
    if (template && template.data) {
      const data = JSON.parse(atob(template.data))
      setFieldValue('name', data.name)
      setFieldValue('description', data.description)
      setFieldValue('templateId', template.id)
    } else {
      setFieldValue('templateId', '')
    }
  }

  const initialValues = ProjectSchema.cast(project || {})
  const yearCount = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
  const months = numberRange(1, 12)
  const onStartPeriodChange = setFieldValue => e =>
    setFieldValue(
      'startPeriod', e.target.value ? e.target.value.stringValue : null
    )
  const isNew = !project || !project.id

  return (
    <Observer>
      {() => (
        <Dialog
          open={open}
          modal="true"
          fullScreen={fullscreen}
          aria-labelledby="add-edit-project-dialog"
          onClose={onClose}
          {...omit(props, 'error')}
        >
          <DialogTitle>
            {isNew ? (
              <FormattedMessage id="projects.projects.modal.new.title" />
            ) : (
              <FormattedMessage id="projects.projects.modal.edit.title" />
            )}
          </DialogTitle>
          {/* { error && */}
          {/* <NotificationBar type="error" message={ String(error) } effect="scale" /> */}
          {/* } */}
          <Formik
            initialValues={project || initialValues}
            validationSchema={ProjectSchema}
            onSubmit={onSubmit}
          >
            {({ values, dirty, isValid, isSubmitting, setFieldValue }) => (
              <Form>
                <DialogContent>
                  <Grid container spacing={3}>
                    {isNew && (
                      <Grid item xs={12}>
                        <Typography component="p" paragraph>
                          Start from scratch or use a project template
                        </Typography>
                        <TemplateList
                          value={values.templateId}
                          onSelect={onSelectTemplate(setFieldValue)}
                        />
                      </Grid>
                    )}
                    {isNew && (
                      <Grid item xs={12}>
                        <Typography
                          variant="h6"
                          className={classes.sectionTitle}
                        >
                          <FormattedMessage id="projects.projects.modal.properties.title" />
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
                              id: 'common.instructions.provideName',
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
                              id: 'common.instructions.provideDescription',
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
                              <MenuItem
                                key={`year-option-${year}`}
                                value={year}
                              >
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
                            onChange={onStartPeriodChange(setFieldValue)}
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
                    <Grid item xs={12} md={6}>
                      <Field name="fiscalStartMonth">
                        {props => (
                          <TextField
                            select
                            fullWidth
                            margin="none"
                            label={
                              <FormattedMessage id="project.fiscalStartMonth" />
                            }
                            {...fieldToTextField(props)}
                          >
                            {months.map(m => (
                              <MenuItem
                                key={`fiscal-start-month-opt-${m}`}
                                value={m}
                              >
                                <FormattedDate
                                  value={new Date(2000, m - 1, 1)}
                                  month="long"
                                />
                              </MenuItem>
                            ))}
                          </TextField>
                        )}
                      </Field>
                    </Grid>
                    {isNew && (
                      <Grid item xs={12} md={6}>
                        <Field name="public">
                          {props => (
                            <FormControlLabel
                              className={classes.radioRow}
                              value="true"
                              control={<Checkbox {...fieldToCheckbox(props)} />}
                              label={
                                <FormattedMessage id="project.makePublic" />
                              }
                            />
                          )}
                        </Field>
                      </Grid>
                    )}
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
  )
}

ProjectModal.propTypes = {
  project: PropTypes.object,
  open: PropTypes.bool,
  onClose: PropTypes.func.isRequired,
  loadProjects: PropTypes.func.isRequired,
  createProject: PropTypes.func.isRequired,
  updateProject: PropTypes.func.isRequired,
}

const mapStateToProps = stores => ({
  loadProjects: stores.projectStore.getAll,
  createProject: stores.projectStore.create,
  updateProject: stores.projectStore.update,
})

export default compose(
  inject(mapStateToProps),
  injectIntl
)(ProjectModal)
