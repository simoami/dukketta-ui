import React                  from 'react';
import PropTypes              from 'prop-types';
import { compose }            from 'recompose';
import { withStyles }         from '@material-ui/core/styles';
import {inject, observer} from 'mobx-react';
import {Field}  from 'formik';
import { fieldToTextField }   from 'core/helpers/form';

// Components
import { FormattedMessage, injectIntl } from 'react-intl';
import Grid                   from '@material-ui/core/Grid';
import TextField              from '@material-ui/core/TextField';
import Typography             from '@material-ui/core/Typography';
import MenuItem               from '@material-ui/core/MenuItem';
import FormControl            from '@material-ui/core/FormControl';
import InputLabel             from '@material-ui/core/InputLabel';
import IconButton             from '@material-ui/core/IconButton';
import CreateNewFolderIcon    from '@material-ui/icons/CreateNewFolder';
import Tooltip                from '@material-ui/core/Tooltip';
import FlowLabel              from 'components/FlowLabel';
import ButtonSelect           from 'components/ButtonSelect';
import HelpIcon               from 'components/HelpIcon';

const styles = theme => ({
  leftIcon: {
    marginRight: theme.spacing.unit * 2
  },
  flexContainer: {
    display: 'flex'
  },
  actionButton: {
    marginLeft: theme.spacing.unit / 2,
    marginBottom: -theme.spacing.unit / 2,
    alignSelf: 'flex-end'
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
    marginBottom: -theme.spacing.unit * 2
  }
});

class FlowSettings extends React.Component {

  filterPLCategories = (option) => {
    const { values: { flow } } = this.props;
    return option.flowType.split(',').includes(flow.type)
      && (!option.cashFlow || option.cashFlow.split(',').includes(flow.cashFlow))
      && (!option.balanceSheet || option.balanceSheet.split(',').includes(flow.balanceSheet))
      && (!option.balanceSheetSubcategory || option.balanceSheetSubcategory.split(',').includes(flow.balanceSheetSubcategory));
  };

  filterProfitLossSubcategories = (option) => {
    const { values: { flow } } = this.props;
    return option.flowType.split(',').includes(flow.type)
      && (!option.cashFlow || option.cashFlow.split(',').includes(flow.cashFlow))
      && (!option.profitLoss || option.profitLoss.split(',').includes(flow.profitLoss))
      && option.balanceSheet === flow.balanceSheet;
  };

  filterBSSubcategories = (option) => {
    const { values: { flow } } = this.props;
    return option.selectable && option.flowType.split(',').includes(flow.type)
      && (!option.cashFlow || option.cashFlow.split(',').includes(flow.cashFlow))
      && (!option.profitLoss || option.profitLoss.split(',').includes(flow.profitLoss))
      && option.balanceSheet === flow.balanceSheet;
  };

  onFieldChange = name => ({ target }) => this.onValueChange(name, target.value);
  onTabChange = name => (e, value) => this.onValueChange(name, value);
  onValueChange = (name, value) => {

    const { values: { flow }, setFieldValue } = this.props;
    const flowState = {
      ...flow,
      [name]: value
    };

    // reset fs mapping if any relevant parameters are changed
    if (['type'].includes(name)) {
      flowState.profitLoss = 'none';
      flowState.profitLossSubcategory = '';
      flowState.balanceSheet = 'equity';
      flowState.balanceSheetSubcategory = 'retained-earnings';
    }
    if (['cashFlow'].includes(name) && flow.type !== 'loan') {
      flowState.profitLoss = 'none';
      flowState.profitLossSubcategory = '';
      flowState.balanceSheet = 'equity';
      flowState.balanceSheetSubcategory = 'retained-earnings';
    }
    if (['profitLoss'].includes(name)) {
      flowState.profitLossSubcategory = '';
    }
    if (['balanceSheet'].includes(name)) {
      flowState.profitLoss = 'none';
      flowState.profitLossSubcategory = '';
      flowState.balanceSheetSubcategory = '';
    }
    if (['balanceSheetSubcategory'].includes(name)) {
      if (value === 'retained-earnings') {
        if (flowState.profitLoss === 'none') {
          flowState.profitLoss = null;
          flowState.profitLossSubcategory = '';
        }
      } else {
        if (flowState.profitLoss !== 'none') {
          flowState.profitLoss = 'none';
          flowState.profitLossSubcategory = '';
        }
      }
    }
    setFieldValue('flow', flowState);
  };

  render() {

    const {
      classes,
      assemblies,
      values: { flow },
      viewStore,
      flowStore,
      intl
    } = this.props;

    const disableEdit = flow.source === 'preset' || flow.type === 'loan';
    const disableCFEdit = flow.source === 'preset'
    const disableBSEdit = flow.source === 'preset' || flow.type === 'loan'
    const disablePLEdit = flow.source === 'preset' || flow.type === 'loan'

    const plOptions = flowStore.profitLossOptions
      // .filter(this.filterPLCategories)
      .map(v => {
        return {
          ...v,
          label: <FormattedMessage id={`flows.common.profitLoss.${v.id}`} />,
          disabled: !this.filterPLCategories(v)
        }
      });
    const cfOptions = flowStore.cashFlowOptions.map(v => {
      return {
        ...v,
        label: <FormattedMessage id={`flows.common.cashFlow.${v.id}`} />
      }
    });
    const bsOptions = flowStore.balanceSheetOptions.map(v => {
      return {
        ...v,
        label: <FormattedMessage id={`flows.common.balanceSheet.${v.id}`} />
      }
    });
    const plSubOptions = flowStore.profitLossSubcategoryOptions.filter(this.filterProfitLossSubcategories);
    const bsSubOptions = flowStore.balanceSheetSubcategoryOptions.filter(this.filterBSSubcategories);

    return (
      <React.Fragment>
        <Grid container spacing={24}>
          <Grid item xs={12} sm={6}>
            <Field name="flow.name">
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

          <Grid item xs={12} sm={6}>
            <Field name="flow.description">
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

          <Grid item xs={12} sm={6}>
            <FormControl>
              <InputLabel shrink={true}><FormattedMessage id="flows.common.type.label" /></InputLabel>
            </FormControl>
            <FlowLabel type={flow.type} />
          </Grid>

          <Grid item xs={12} sm={6} className={classes.flexContainer}>
            <Field name="flow.assemblyId" disabled={!assemblies.length}>
              {props => (
                <TextField
                  fullWidth
                  width={150}
                  margin="none"
                  select
                  SelectProps={{ displayEmpty: true }}
                  InputLabelProps={{shrink: true}}
                  label={<FormattedMessage id="common.labels.assembly" />}
                  {...fieldToTextField(props, { disabled: !assemblies.length })}
                >
                  {assemblies.map(option => (
                    <MenuItem key={option.id} value={option.id}>
                      {option.name}
                    </MenuItem>
                  ))}
                  {!assemblies.length && (
                    <MenuItem value="">
                      <em><FormattedMessage id="flows.addFlow.settings.noAssemblies" /></em>
                    </MenuItem>)
                  }

                </TextField>)
              }
            </Field>

            <IconButton
              className={classes.actionButton}
              color="inherit"
              aria-label={intl.formatMessage({ id: 'flows.addFlow.settings.addAssembly'})}
              onClick={viewStore.toggleCreateAssemblyDialog}
            >
              <Tooltip placement="top" title={<FormattedMessage id="flows.addFlow.settings.addAssembly" />}>
                <CreateNewFolderIcon />
              </Tooltip>
            </IconButton>
          </Grid>
        </Grid>

        <div className={classes.divider}/>

        <Grid container spacing={24} alignItems="flex-end">

          {/*Row 1*/}
          <Grid item xs={12} className={classes.fsLabel}>
            <Typography variant="subtitle1">
              <FormattedMessage id="flows.common.cashFlow.label" />
              <HelpIcon placement="right" text={<FormattedMessage id="flows.common.cashFlow.definition" />} />
            </Typography>
          </Grid>

          {/*Row 2*/}
          <Grid item xs={12}>
            <ButtonSelect
              variant="fullWidth"
              values={cfOptions}
              valueKey="id"
              value={flow.cashFlow}
              disabled={disableCFEdit}
              onChange={this.onTabChange('cashFlow')}
            />
          </Grid>

          {/*Row 3*/}
          <Grid item xs={12} className={classes.fsLabel}>
            <Typography variant="subtitle1">
              <FormattedMessage id="flows.common.balanceSheet.label" />
              <HelpIcon placement="right" text={<FormattedMessage id="flows.common.balanceSheet.definition" />} />
            </Typography>
          </Grid>

          {/*Row 4*/}
          <Grid item xs={12}>
            <ButtonSelect
              variant="fullWidth"
              values={bsOptions}
              valueKey="id"
              value={flow.balanceSheet}
              disabled={disableBSEdit}
              onChange={this.onTabChange('balanceSheet')}
            />
            <Field name="flow.balanceSheetSubcategory">
              {props => (
                <TextField
                  margin="none"
                  select
                  SelectProps={{ displayEmpty: true }}
                  InputLabelProps={{ shrink: true }}
                  label={<FormattedMessage id="flows.common.subcategory.label" />}
                  placeholder={intl.formatMessage({ id: 'common.instructions.selectOption' })}
                  {...fieldToTextField(props, { disabled: disableBSEdit || !bsSubOptions.length })}
                  onChange={this.onFieldChange('balanceSheetSubcategory')}
                >
                  {bsSubOptions.length > 0 &&
                    bsSubOptions.map((option) => (
                      <MenuItem key={`bs-cat-option-${option.id}`} value={option.id}>{option.name}</MenuItem>
                    ))}

                  {!bsSubOptions.length &&
                    <MenuItem value="">
                      <em><FormattedMessage id="flows.addFlow.settings.noOptions" /></em>
                    </MenuItem>
                  }
                </TextField>)
              }
            </Field>
          </Grid>

          {/*Row 5*/}
          <Grid item xs={12} className={classes.fsLabel}>
            <Typography variant="subtitle1">
              <FormattedMessage id="flows.common.profitLoss.label" />
              <HelpIcon placement="right" text={<FormattedMessage id="flows.common.profitLoss.definition" />} />
            </Typography>
          </Grid>

          {/*Row 6*/}
          <Grid item xs={12}>
            <ButtonSelect
              variant="fullWidth"
              values={plOptions}
              valueKey="id"
              value={flow.profitLoss}
              disabled={disablePLEdit}
              onChange={this.onTabChange('profitLoss')}
            />
            <Field name="flow.profitLossSubcategory" disabled={disableEdit || !plSubOptions.length}>
              {props => (
                <TextField
                  margin="none"
                  select
                  SelectProps={{ displayEmpty: true }}
                  InputLabelProps={{shrink: true}}
                  label={<FormattedMessage id="flows.common.subcategory.label" />}
                  placeholder={intl.formatMessage({ id: 'common.instructions.selectOption'})}
                  {...fieldToTextField(props, { disabled: disablePLEdit || !plSubOptions.length })}
                  onChange={this.onFieldChange('profitLossSubcategory')}
                >
                  { plSubOptions.length > 0 &&
                  plSubOptions.map((option) => (
                    <MenuItem key={`profit-loss-cat-option-${option.id}`} value={option.id}>{option.name}</MenuItem>
                  ))}
                  { !plSubOptions.length &&
                  <MenuItem value="">
                    <em><FormattedMessage id="flows.addFlow.settings.noOptions" /></em>
                  </MenuItem>
                  }
                </TextField>)
              }
            </Field>
          </Grid>

        </Grid>
      </React.Fragment>
    )
  }
}

FlowSettings.propTypes = {
  values: PropTypes.object.isRequired,
  assemblies: PropTypes.arrayOf(PropTypes.object).isRequired
};

const mapStateToProps = stores => ({
  viewStore: stores.viewStore,
  flowStore: stores.flowStore,
  assemblies: stores.assemblyStore.items
});

export default compose(
  inject(mapStateToProps),
  observer,
  withStyles(styles),
  injectIntl
)(FlowSettings);
