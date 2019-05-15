import React                  from 'react';
import PropTypes              from 'prop-types';
import { compose }            from 'recompose';
import { inject, observer } from 'mobx-react';
import { withStyles }         from '@material-ui/core/styles';
import { monthsBetween, parseDate, stringDateWithOffset } from 'core/helpers/common';
import { Formik, Form, Field } from 'formik';
import { fieldToTextField, fieldToMonthField } from 'core/helpers/form';
import { FormattedMessage, injectIntl } from 'react-intl';
import { FlowSchema } from 'core/helpers/validations';
// Components
import Grid                             from '@material-ui/core/Grid';
import TextField                        from '@material-ui/core/TextField';
import Button                           from '@material-ui/core/Button';
import CircularProgress                 from '@material-ui/core/CircularProgress';
import Divider                          from '@material-ui/core/Divider';
import Typography                       from '@material-ui/core/Typography';
import MonthField                       from 'components/MonthField';
import HelpIcon                         from 'components/HelpIcon';
import NavigateNextIcon from '@material-ui/icons/NavigateNext';
import Chip from '@material-ui/core/Chip';

const styles = theme => ({
  root: theme.mixins.gutters({
    paddingTop: theme.spacing.unit * 2,
    paddingBottom: theme.spacing.unit * 2,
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
    marginRight: theme.spacing.unit
  },
  actionBar: {
    marginTop: theme.spacing.unit
  },
  labelControl: {
    marginTop: theme.spacing.unit * 2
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
    margin: `${theme.spacing.unit}px 0`
  },
  fsLabel: {
    marginBottom: -theme.spacing.unit
  },
  separator: {
    margin: `0 ${theme.spacing.unit / 4}px`
  },
  path: {
    display: 'flex',
    alignItems: 'center'
  }
});

const mapStateToProps = stores => ({
  flow: stores.flowStore.item,
  project: stores.flowStore.item && stores.flowStore.item.project,
  flowStore: stores.flowStore,
  error: stores.flowStore.error
});

@inject(mapStateToProps)
@observer
class FlowProperties extends React.Component {

  onFieldChange = name => ({ target }) => this.onValueChange(name, target.value);
  onTabChange = name => (e, value) => this.onValueChange(name, value);
  onDateChange = value => {
    const { project: { startPeriod } } = this.props;
    return startPeriod ? monthsBetween(new Date(startPeriod), new Date(value.stringValue)) : 0;
  };
  onValueChange = (name, value) => {
    const { values: flow, setFieldValue } = this.props;
    const flowState = {
      ...flow,
      [name]: value
    };
    const { project: { startPeriod } } = this.props;
    if (name === 'startPeriod') {
      setFieldValue(name, startPeriod ? monthsBetween(new Date(startPeriod), new Date(value.stringValue)) : 0);
    } else {
      setFieldValue(name, value)
    }

    // reset fs mapping if any relevant parameters are changed
    if (['type','cashFlow'].includes(name)) {
      setFieldValue('profitLoss','none');
      setFieldValue('profitLossSubcategory', '');
      setFieldValue('balanceSheet', 'equity');
      setFieldValue('balanceSheetSubcategory', 'retained-earnings');
    }
    if (['profitLoss'].includes(name)) {
      setFieldValue('profitLossSubcategory', '');
    }
    if (['balanceSheet'].includes(name)) {
      setFieldValue('profitLoss', 'none');
      setFieldValue('profitLossSubcategory', '');
      setFieldValue('balanceSheetSubcategory', '');
    }
    if (['balanceSheetSubcategory'].includes(name)) {
      if (value === 'retained-earnings') {
        if (flowState.profitLoss === 'none') {
          setFieldValue('profitLoss', null);
          setFieldValue('profitLossSubcategory', '');
        }
      } else {
        if (flowState.profitLoss !== 'none') {
          setFieldValue('profitLoss', 'none');
          setFieldValue('profitLossSubcategory', '');
        }
      }
    }
  };

  onSubmit = (values, { setSubmitting, resetForm }) => {
    const { flowStore } = this.props;
    flowStore.updateById(values.id, values)
      .then(() => flowStore.getById(values.id))
      .finally(() => {
        resetForm(values);
        setSubmitting(false);
      });
  };

  filterPLCategories = (option) => {
    const { flow } = this.props;
    return option.flowType.split(',').includes(flow.type)
      && (!option.cashFlow || option.cashFlow.split(',').includes(flow.cashFlow))
      && (!option.balanceSheet || option.balanceSheet.split(',').includes(flow.balanceSheet));
  };

  filterProfitLossSubcategories = (option) => {
    const { flow } = this.props;
    return option.flowType.split(',').includes(flow.type)
      && (!option.cashFlow || option.cashFlow.split(',').includes(flow.cashFlow))
      && (!option.profitLoss || option.profitLoss.split(',').includes(flow.profitLoss))
      && option.balanceSheet === flow.balanceSheet;
  };

  filterBSSubcategories = (option) => {
    const { flow } = this.props;
    return option.selectable && option.flowType.split(',').includes(flow.type)
      && (!option.cashFlow || option.cashFlow.split(',').includes(flow.cashFlow))
      && (!option.profitLoss || option.profitLoss.split(',').includes(flow.profitLoss))
      && option.balanceSheet === flow.balanceSheet;
  };

  getStringDate = (value) => {
    const { project } = this.props;
    const offset = value || 0;
    return project && project.startPeriod ? stringDateWithOffset(parseDate(project.startPeriod), offset) : '';
  };

  render() {

    const { classes, flow, project, intl, flowStore } = this.props;
    const bsSubcategoryLabel = (flowStore.balanceSheetSubcategoryOptions
      .find(v => v.id === flow.balanceSheetSubcategory) || {}).name
    const plSubcategoryLabel = (flowStore.profitLossSubcategoryOptions
      .find(v => v.id === flow.profitLossSubcategory) || {}).name
    const offset = flow.startPeriod || 0;
    const stringDate = project && project.startPeriod ? stringDateWithOffset(parseDate(project.startPeriod), offset) : '';

    return (
      <React.Fragment>
        <Formik
          initialValues={flow}
          validationSchema={FlowSchema}
          onSubmit={this.onSubmit}
        >
          {({ values, dirty, isValid, isSubmitting, handleReset }) => (
            <Form>
              <div className={classes.root}>
                <Grid container spacing={24} className={classes.content}>
                  {/*<Grid item xs={12}>*/}
                  {/*<FormControl>*/}
                  {/*<InputLabel shrink={true}><FormattedMessage id="flows.common.type.label" /></InputLabel>*/}
                  {/*<FlowLabel type={flow.type} className={classes.labelControl}>*/}
                  {/*<FormattedMessage id={`flows.common.type.${flow.type}`} />*/}
                  {/*</FlowLabel>*/}
                  {/*</FormControl>*/}
                  {/*</Grid>*/}

                  <Grid item xs={12} md={6}>
                    <Field name="name">
                      {props => (
                        <TextField
                          fullWidth
                          margin="none"
                          label={<FormattedMessage id="common.labels.name" />}
                          placeholder={intl.formatMessage({ id: 'common.instructions.provideName'})}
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
                          label={<FormattedMessage id="common.labels.description" />}
                          placeholder={intl.formatMessage({ id: 'common.instructions.provideDescription'})}
                          {...fieldToTextField(props)}
                        />)
                      }
                    </Field>
                  </Grid>

                  {stringDate &&
                    <Grid item xs={12} md={6}>
                      <Field name="startPeriod">
                        {props => (
                          <MonthField
                            fullWidth
                            margin="none"
                            label={<FormattedMessage id="common.labels.startPeriod" />}
                            placeholder={intl.formatMessage({ id: 'common.instructions.provideStartPeriod' })}
                            {...fieldToMonthField(props, { getValue: this.getStringDate, onChange: this.onDateChange })}
                          />
                        )}
                      </Field>
                    </Grid>
                  }

                  <Grid item xs={12}>

                    <div className={classes.divider}/>

                    <Grid container spacing={24} alignItems="flex-end">
                      {/*Row 1*/}
                      <Grid item xs={3} className={classes.fsLabel}>
                        <Typography variant="subtitle1">
                          <FormattedMessage id="flows.common.cashFlow.label" />
                          <HelpIcon placement="right" text={<FormattedMessage id="flows.common.cashFlow.definition" />} />
                        </Typography>
                        <Chip label={<FormattedMessage id={`flows.common.cashFlow.${values.cashFlow}`} />} />
                      </Grid>

                      {/*Row 2*/}
                      <Grid item xs={5} className={classes.fsLabel}>
                        <Typography variant="subtitle1">
                          <FormattedMessage id="flows.common.balanceSheet.label" />
                          <HelpIcon placement="right" text={<FormattedMessage id="flows.common.balanceSheet.definition" />} />
                        </Typography>
                        <div className={classes.path}>
                          <Chip label={<FormattedMessage id={`flows.common.balanceSheet.${values.balanceSheet}`} />} />
                          {bsSubcategoryLabel && <NavigateNextIcon className={classes.separator} />}
                          {bsSubcategoryLabel && <Chip label={bsSubcategoryLabel} />}
                        </div>
                      </Grid>

                      {/*Row 3*/}
                      <Grid item xs={4} className={classes.fsLabel}>
                        <Typography variant="subtitle1">
                          <FormattedMessage id="flows.common.profitLoss.label" />
                          <HelpIcon placement="right" text={<FormattedMessage id="flows.common.profitLoss.definition" />} />
                        </Typography>
                        <div className={classes.path}>
                          <Chip label={<FormattedMessage id={`flows.common.profitLoss.${values.profitLoss}`} />} />
                          {plSubcategoryLabel && <NavigateNextIcon className={classes.separator} />}
                          {plSubcategoryLabel && <Chip label={plSubcategoryLabel} />}
                        </div>
                      </Grid>
                    </Grid>
                  </Grid>

                  <Grid item xs={12} className={classes.actionBar}>
                    <Button color="primary" onClick={handleReset} className={classes.button} disabled={!dirty || isSubmitting}>
                      <FormattedMessage id="common.actions.reset" />
                    </Button>
                    <Button type="submit" variant="contained" color="primary" className={classes.button} disabled={!isValid || !dirty || isSubmitting}>
                      {!isSubmitting ? <FormattedMessage id="common.actions.save" /> : <CircularProgress color="inherit" size={24} className={classes.buttonProgress} />}
                    </Button>
                  </Grid>

                </Grid>
              </div>
              <Divider />
            </Form>
          )}
        </Formik>

      </React.Fragment>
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
