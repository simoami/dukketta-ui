import React, { useMemo } from 'react'
import PropTypes from 'prop-types'
import { inject, Observer } from 'mobx-react'
import { numberRange, omit } from 'core/helpers/common'
import { fieldToTextField, fieldToPanelField } from 'core/helpers/form'
import { FormattedDate, injectIntl } from 'react-intl'
import { Formik, Form, Field } from 'formik'
import { compose } from 'recompose'
import useMediaQuery from '@material-ui/core/useMediaQuery'
// Components
import Dialog from '@material-ui/core/Dialog'
import DialogContent from '@material-ui/core/DialogContent'
import DialogActions from '@material-ui/core/DialogActions'
import DialogTitle from '@material-ui/core/DialogTitle'
import TextField from '@material-ui/core/TextField'
import MenuItem from '@material-ui/core/MenuItem'
import Button from 'components/Button'
import MonthField from 'components/MonthField'
import { ProjectSchema } from 'core/helpers/validations'
import { Trans, useTranslation } from 'react-i18next'
import VisibilitySelector from 'components/VisibilitySelector/VisibilitySelector'
import { Panel, PanelHeader, PanelField } from 'components/Panel'
import { FormControl } from '@material-ui/core'
import TemplateList from './components/TemplateList'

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
  const { t } = useTranslation()
  const fullscreen = useMediaQuery(theme => theme.breakpoints.down('xs'))
  const onSubmit = async (values, { setSubmitting }) => {
    try {
      await (values.id ? updateProject : createProject)(values)
      await loadProjects()
      setSubmitting(false)
      onClose()
    } catch (err) {
      setSubmitting(false)
    }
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

  const initialValues = useMemo(() => ProjectSchema().cast(project || {}), [project])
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
        <Formik
          initialValues={initialValues}
          validationSchema={ProjectSchema()}
          onSubmit={onSubmit}
        >
          {({ values, dirty, isValid, isSubmitting, setFieldValue }) => (
            <Form>

              <Dialog
                open={open}
                modal="true"
                fullScreen={fullscreen}
                aria-labelledby="add-edit-project-dialog"
                onClose={onClose}
                {...omit(props, 'error')}
              >
                <DialogTitle>
                  {isNew
                    ? (
                      <Trans i18nKey="projects.projects.modal.new.title" />
                    )
                    : (
                      <Trans i18nKey="projects.projects.modal.edit.title" />
                    )}
                </DialogTitle>
                {/* { error && */}
                {/* <NotificationBar type="error" message={ String(error) } effect="scale" /> */}
                {/* } */}
                <DialogContent>

                  {isNew && (
                    <Panel variant="outlined">
                      <PanelHeader title="Project Templates" />
                      <PanelField
                        help="Start from scratch or use a project template. You can create a template from an existing project"
                        inline={false}
                        field={
                          <TemplateList
                            value={values.templateId}
                            onSelect={onSelectTemplate(setFieldValue)}
                          />
                        }
                      />
                    </Panel>
                  )}

                  <Panel variant="outlined">
                    {isNew && (
                      <PanelHeader title={<Trans i18nKey="projects.projects.modal.properties.title" />} />
                    )}
                    <Field name="name">
                      {props => (
                        <PanelField
                          required
                          label={<Trans i18nKey="common.labels.name" />}
                          placeholder={t('common.instructions.provideName')}
                          {...fieldToPanelField(props)}
                          field={
                            <TextField
                              fullWidth
                              size="small"
                              margin="none"
                              variant="outlined"
                              {...fieldToTextField(props)}
                              helperText=""
                            />
                          }
                        />
                      )}
                    </Field>
                    <Field name="description">
                      {props => (
                        <PanelField
                          label={<Trans i18nKey="common.labels.description" />}
                          placeholder={t('common.instructions.provideDescription')}
                          {...fieldToPanelField(props)}
                          field={
                            <TextField
                              fullWidth
                              multiline
                              size="small"
                              margin="none"
                              variant="outlined"
                              rowsMax={4}
                              {...fieldToTextField(props)}
                              helperText=""
                            />
                          }
                        />
                      )}
                    </Field>
                    <Field name="forecastYears">
                      {props => (
                        <PanelField
                          label="Years to forecast"
                          help="Specify the length of your project forecast timeline. This will not automatically extend the length of the project flows"
                          {...fieldToPanelField(props)}
                          field={
                            <TextField
                              fullWidth
                              size="small"
                              margin="none"
                              variant="outlined"
                              type="number"
                              select
                              {...fieldToTextField(props)}
                              helperText=""
                            >
                              {yearCount.map(year => (
                                <MenuItem
                                  key={`year-option-${year}`}
                                  value={year}
                                >
                                  <Trans
                                    i18nKey="flows.pricing.years.unit"
                                    values={{ count: year }}
                                  />
                                </MenuItem>
                              ))}
                            </TextField>
                          }
                        />
                      )}
                    </Field>
                    <Field name="startPeriod">
                      {props => (
                        <PanelField
                          label="Starting Period"
                          {...fieldToPanelField(props)}
                          field={
                            <MonthField
                              fullWidth
                              margin="none"
                              size="small"
                              variant="outlined"
                              {...fieldToTextField(props)}
                              onChange={onStartPeriodChange(setFieldValue)}
                            />
                          }
                        />
                      )}
                    </Field>
                    <Field name="currency">
                      {props => (
                        <PanelField
                          label="Currency"
                          help="Set the project's currency symbol. This will not affect any figures and is only used for formatting"
                          {...fieldToPanelField(props)}
                          field={
                            <TextField
                              select
                              fullWidth
                              margin="none"
                              size="small"
                              variant="outlined"
                              {...fieldToTextField(props)}
                            >
                              <MenuItem value="usd">USD - US Dollars</MenuItem>
                              <MenuItem value="eur">EUR - Euros</MenuItem>
                            </TextField>
                          }
                        />
                      )}
                    </Field>
                    <Field name="fiscalStartMonth">
                      {props => (
                        <PanelField
                          label={<Trans i18nKey="project.fiscalStartMonth" />}
                          help="Set the starrt month for your fiscal year"
                          {...fieldToPanelField(props)}
                          field={
                            <TextField
                              select
                              fullWidth
                              margin="none"
                              size="small"
                              variant="outlined"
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
                          }
                        />
                      )}
                    </Field>
                  </Panel>

                  {isNew && (
                    <Panel variant="outlined">
                      {/* <PanelHeader title="Visibility" /> */}
                      <Field name="visibility">
                        {props => (
                          <PanelField
                            label="Who has access?"
                            help="Specify how you want to share this project"
                            {...fieldToPanelField(props)}
                            field={
                              <FormControl variant="outlined" size="small" margin="none">
                                <VisibilitySelector
                                  value={props.field.value}
                                  onChange={e => props.form.setFieldValue(props.field.name, e.target.value)}
                                />
                              </FormControl>
                            }
                          />
                        )}
                      </Field>
                    </Panel>
                  )}

                </DialogContent>
                <DialogActions>
                  <Button
                    color="primary"
                    onClick={onClose}
                    disabled={isSubmitting}
                  >
                    <Trans i18nKey="common.actions.cancel" />
                  </Button>
                  <Button
                    variant="contained"
                    color="primary"
                    type="submit"
                    busy={isSubmitting}
                    disabled={!isValid || !dirty}
                  >
                    {isNew
                      ? (
                        <Trans i18nKey="common.actions.create" />
                      )
                      : (
                        <Trans i18nKey="common.actions.save" />
                      )}
                  </Button>
                </DialogActions>
              </Dialog>
            </Form>
          )}
        </Formik>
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
