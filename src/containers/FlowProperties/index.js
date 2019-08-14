import React from 'react';
import PropTypes from 'prop-types';
import { compose } from 'recompose';
import { inject, observer } from 'mobx-react';
import { withStyles } from '@material-ui/core/styles';
import {
  monthsBetween,
  parseDate,
  stringDateWithOffset
} from 'core/helpers/common';
import { Formik, Form, Field } from 'formik';
import { fieldToTextField, fieldToMonthField } from 'core/helpers/form';
import { FormattedMessage, injectIntl } from 'react-intl';
import { FlowSchema } from 'core/helpers/validations';
// Components
import Grid from '@material-ui/core/Grid';
import TextField from '@material-ui/core/TextField';
import Button from '@material-ui/core/Button';
import CircularProgress from '@material-ui/core/CircularProgress';
import Divider from '@material-ui/core/Divider';
import Typography from '@material-ui/core/Typography';
import MonthField from 'components/MonthField';
import HelpIcon from 'components/HelpIcon';
import NavigateNextIcon from '@material-ui/icons/NavigateNext';
import Chip from '@material-ui/core/Chip';

const styles = theme => ({
  root: theme.mixins.gutters({
    paddingTop: theme.spacing(2),
    paddingBottom: theme.spacing(2),
    backgroundColor: theme.palette.common.white
  }),
  content: {
    [theme.breakpoints.up('md')]: {
      maxWidth: 700
    }
  },
  field: {
    width: 150
  },
  button: {
    marginRight: theme.spacing(1)
  },
  actionBar: {
    marginTop: theme.spacing(1)
  },
  labelControl: {
    marginTop: theme.spacing(2)
  },
  buttonProgress: {
    position: 'absolute',
    top: '50%',
    left: '50%',
    marginTop: -12,
    marginLeft: -12
  },
  avatar: {
    backgroundColor: theme.standards.colors.gray[400]
  },
  icon: {
    width: 40,
    height: 40
  },
  divider: {
    margin: theme.spacing(1, 0)
  },
  fsLabel: {
    marginBottom: -theme.spacing(1)
  },
  separator: {
    margin: theme.spacing(0, 0.25)
  },
  path: {
    display: 'flex',
    alignItems: 'center'
  }
});

const mapStateToProps = stores => ({
  flow: stores.flowStore.item,
  loading: stores.flowStore.loading,
  project: stores.flowStore.item && stores.flowStore.item.project,
  flowStore: stores.flowStore,
  error: stores.flowStore.error
});

@inject(mapStateToProps)
@observer
class FlowProperties extends React.Component {
  getStringDate = value => {
    const { project } = this.props;
    const offset = value || 0;
    return project && project.startPeriod
      ? stringDateWithOffset(parseDate(project.startPeriod), offset)
      : '';
  };

  getOffset = value => {
    const {
      project: { startPeriod }
    } = this.props;
    return startPeriod
      ? monthsBetween(parseDate(startPeriod), parseDate(value.stringValue))
      : 0;
  };

  onSubmit = (values, { setSubmitting, resetForm }) => {
    const { flowStore } = this.props;
    flowStore
      .updateById(values.id, values)
      .then(() => flowStore.getById(values.id))
      .finally(() => {
        resetForm(values);
        setSubmitting(false);
      });
  };

  render() {
    const { classes, flow, project, loading, intl, flowStore } = this.props;
    const bsSubcategoryLabel =
      flow &&
      (
        flowStore.balanceSheetSubcategoryOptions.find(
          v => v.id === flow.balanceSheetSubcategory
        ) || {}
      ).name;
    const plSubcategoryLabel =
      flow &&
      (
        flowStore.profitLossSubcategoryOptions.find(
          v => v.id === flow.profitLossSubcategory
        ) || {}
      ).name;
    const offset = (flow && flow.startPeriod) || 0;
    const stringDate =
      project && project.startPeriod
        ? stringDateWithOffset(parseDate(project.startPeriod), offset)
        : '';

    if (!flow) {
      return loading ? (
        <CircularProgress color="inherit" className={classes.buttonProgress} />
      ) : null;
    }

    return (
      <Formik
        initialValues={flow}
        validationSchema={FlowSchema}
        onSubmit={this.onSubmit}
      >
        {({ values, dirty, isValid, isSubmitting, handleReset }) => (
          <Form>
            <div className={classes.root}>
              <Grid container spacing={3} className={classes.content}>
                <Grid item xs={12} md={6}>
                  <Field name="name">
                    {props => (
                      <TextField
                        fullWidth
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

                {stringDate && (
                  <Grid item xs={12} md={6}>
                    <Field name="startPeriod">
                      {props => (
                        <MonthField
                          fullWidth
                          margin="none"
                          label={
                            <FormattedMessage id="common.labels.startPeriod" />
                          }
                          placeholder={intl.formatMessage({
                            id: 'common.instructions.provideStartPeriod'
                          })}
                          {...fieldToMonthField(props, {
                            getStringValue: this.getStringDate,
                            getOffset: this.getOffset
                          })}
                        />
                      )}
                    </Field>
                  </Grid>
                )}

                <Grid item xs={12}>
                  <div className={classes.divider} />

                  <Grid container spacing={3}alignItems="flex-end">
                    {/*Row 1*/}
                    <Grid item xs={12} className={classes.fsLabel}>
                      <Typography variant="subtitle1" paragraph>
                        <FormattedMessage id="flows.common.cashFlow.label" />
                        <HelpIcon
                          placement="right"
                          text={
                            <FormattedMessage id="flows.common.cashFlow.definition" />
                          }
                        />
                      </Typography>
                      <Chip
                        label={
                          <FormattedMessage
                            id={`flows.common.cashFlow.${values.cashFlow}`}
                          />
                        }
                      />
                    </Grid>

                    {/*Row 2*/}
                    <Grid item xs={12} className={classes.fsLabel}>
                      <Typography variant="subtitle1" paragraph>
                        <FormattedMessage id="flows.common.balanceSheet.label" />
                        <HelpIcon
                          placement="right"
                          text={
                            <FormattedMessage id="flows.common.balanceSheet.definition" />
                          }
                        />
                      </Typography>
                      <div className={classes.path}>
                        <Chip
                          label={
                            <FormattedMessage
                              id={`flows.common.balanceSheet.${
                                values.balanceSheet
                              }`}
                            />
                          }
                        />
                        {bsSubcategoryLabel && (
                          <NavigateNextIcon className={classes.separator} />
                        )}
                        {bsSubcategoryLabel && (
                          <Chip label={bsSubcategoryLabel} />
                        )}
                      </div>
                    </Grid>

                    {/*Row 3*/}
                    <Grid item xs={12} className={classes.fsLabel}>
                      <Typography variant="subtitle1" paragraph>
                        <FormattedMessage id="flows.common.profitLoss.label" />
                        <HelpIcon
                          placement="right"
                          text={
                            <FormattedMessage id="flows.common.profitLoss.definition" />
                          }
                        />
                      </Typography>
                      <div className={classes.path}>
                        <Chip
                          label={
                            <FormattedMessage
                              id={`flows.common.profitLoss.${
                                values.profitLoss
                              }`}
                            />
                          }
                        />
                        {plSubcategoryLabel && (
                          <NavigateNextIcon className={classes.separator} />
                        )}
                        {plSubcategoryLabel && (
                          <Chip label={plSubcategoryLabel} />
                        )}
                      </div>
                    </Grid>
                  </Grid>
                </Grid>

                <Grid item xs={12} className={classes.actionBar}>
                  <Button
                    color="primary"
                    onClick={handleReset}
                    className={classes.button}
                    disabled={!dirty || isSubmitting}
                  >
                    <FormattedMessage id="common.actions.reset" />
                  </Button>
                  <Button
                    type="submit"
                    variant="contained"
                    color="primary"
                    className={classes.button}
                    disabled={!isValid || !dirty || isSubmitting}
                  >
                    {!isSubmitting ? (
                      <FormattedMessage id="common.actions.save" />
                    ) : (
                      <CircularProgress
                        color="inherit"
                        size={24}
                        className={classes.buttonProgress}
                      />
                    )}
                  </Button>
                </Grid>
              </Grid>
            </div>
            <Divider />
          </Form>
        )}
      </Formik>
    );
  }
}

FlowProperties.propTypes = {
  classes: PropTypes.object.isRequired,
  flowId: PropTypes.string
};

export default compose(
  withStyles(styles),
  injectIntl
)(FlowProperties);
