import React                  from 'react';
import PropTypes              from 'prop-types';
import { compose }            from 'recompose';
import { withStyles }         from '@material-ui/core/styles';
import { inject }             from 'mobx-react';

// Components
import { FormattedMessage, injectIntl } from 'react-intl';
import Grid                   from '@material-ui/core/Grid';
import TextField              from '@material-ui/core/TextField';
import Typography             from '@material-ui/core/Typography';
import MenuItem               from '@material-ui/core/MenuItem';
import Radio                  from '@material-ui/core/Radio';
import RadioGroup             from '@material-ui/core/RadioGroup';
import FormControl            from '@material-ui/core/FormControl';
import FormControlLabel       from '@material-ui/core/FormControlLabel';
import InputLabel             from '@material-ui/core/InputLabel';
import IconButton             from '@material-ui/core/IconButton';
import CreateNewFolderIcon    from '@material-ui/icons/CreateNewFolder';
import Tooltip                from '@material-ui/core/Tooltip';
import Avatar                 from '@material-ui/core/Avatar';
import FlowLabel              from 'components/FlowLabel';
import FSIcon                 from './icon-fs.png';
import HelpIcon               from 'components/HelpIcon';

// Cash Flow
const cashFlowOptions = ['operating', 'investing', 'financing'];

// Profit & Loss
const profitLossOptions = [
  { id: 'direct', name: 'Direct', flowType: 'inflow,outflow', cashFlow: 'operating', balanceSheet: 'retained-earnings'},
  { id: 'indirect', name: 'Indirect', flowType: 'inflow,outflow', cashFlow: '', balanceSheet: 'retained-earnings' },
  { id: 'taxes', name: 'Taxes', flowType: 'outflow', cashFlow: '', balanceSheet: 'retained-earnings' },
  { id: 'dividends', name: 'Dividends', flowType: 'outflow', cashFlow: 'financing', balanceSheet: 'retained-earnings' },
  { id: 'none', name: 'None', flowType: 'inflow,outflow', cashFlow: '', balanceSheet: 'assets,liabilities,equity' }
];
// Profit & Loss Subcategories
const profitLossSubcategoryOptions = [
  { id: '1', name: 'Revenue', flowType: 'inflow', cashFlow: 'operating', profitLoss: 'direct', balanceSheet: 'retained-earnings' },
  { id: '2', name: 'COGS', flowType: 'outflow', cashFlow: 'operating', profitLoss: 'direct',	balanceSheet: 'retained-earnings' },
  { id: '3', name: 'SG&A', flowType: 'outflow', cashFlow: 'operating',profitLoss: 'indirect',	balanceSheet: 'retained-earnings' },
  { id: '4', name: 'Unusual Income', flowType: 'inflow', cashFlow: 'operating',	profitLoss: 'indirect',	balanceSheet: 'retained-earnings' },
  { id: '5', name: 'Unusual Expense',	flowType: 'outflow', cashFlow: 'operating', profitLoss: 'indirect',	balanceSheet: 'retained-earnings' },
  { id: '6', name: 'Other Indirect Income',	flowType: 'inflow', cashFlow: 'operating', profitLoss: 'indirect',	balanceSheet: 'retained-earnings' },
  { id: '7', name: 'Other Indirect Expense', flowType: 'outflow', cashFlow: 'operating',	profitLoss: 'indirect',	balanceSheet: 'retained-earnings' },
  { id: '8', name: 'Interest Income',	flowType: 'inflow', cashFlow: 'investing', profitLoss: 'indirect',	balanceSheet: 'retained-earnings' },
  { id: '9', name: 'Interest Expense', flowType: 'outflow', cashFlow: 'financing', profitLoss: 'indirect',	balanceSheet: 'retained-earnings' },
  { id: '10', name: 'Non-operating Income', flowType: 'inflow', cashFlow: 'financing,investing', profitLoss: 'indirect',	balanceSheet: 'retained-earnings' },
  { id: '11', name: 'Non-operating Expense',	flowType: 'outflow', cashFlow: 'financing,investing', profitLoss: 'indirect',	balanceSheet: 'retained-earnings' },
  { id: '12', name: 'Operating',	flowType: 'outflow', cashFlow: 'operating', profitLoss: 'taxes', balanceSheet: 'retained-earnings' },
  { id: '13', name: 'Non Operating',	flowType: 'outflow', cashFlow: 'financing,investing', profitLoss: 'taxes', balanceSheet: 'retained-earnings' },
  { id: '14', name: 'Dividends',	flowType: 'outflow', cashFlow: 'financing', profitLoss: 'dividends', balanceSheet: 'retained-earnings' }
];
// Balance Sheet
const balanceSheetOptions = ['assets', 'liabilities', 'equity', 'retained-earnings'];
// Balance Sheet Subcategories
const balanceSheetSubcategoryOptions = [
  { id: 'fixed-asset', name: 'Fixed Asset', flowType: 'outflow', cashFlow: 'investing', profitLoss: 'none', balanceSheet: 'assets'},
  { id: 'inventory', name: 'Inventory', flowType: 'outflow', cashFlow: '', profitLoss: '', balanceSheet: 'assets'},
  { id: 'securities', name: 'Securities', flowType: 'inflow,outflow', cashFlow: '', profitLoss: '', balanceSheet: 'assets'},
  { id: 'other-assets', name: 'Other Assets', flowType: 'inflow,outflow', cashFlow: '', profitLoss: '', balanceSheet: 'assets'},
  { id: 'debt', name: 'Debt', flowType: 'inflow,outflow', cashFlow: '', profitLoss: '', balanceSheet: 'liabilities'},
  { id: 'other-liabilities', name: 'Other Liabilities', flowType: 'inflow,outflow', cashFlow: '', profitLoss: '', balanceSheet: 'liabilities'},
  { id: 'other-equity', name: 'Other Equity', flowType: 'inflow,outflow', cashFlow: '', profitLoss: '', balanceSheet: 'equity'},
  { id: 'funding', name: 'Funding', flowType: 'inflow', cashFlow: '', profitLoss: '', balanceSheet: 'equity'}
];

const localeMapping = {
  'retained-earnings': 'retainedEarnings'
};

const styles = theme => ({
  leftIcon: {
    marginRight: theme.spacing.unit
  },
  flexContainer: {
    display: 'flex'
  },
  actionButton: {
    marginLeft: theme.spacing.unit / 2,
    marginTop: theme.spacing.unit,
    marginBottom: -theme.spacing.unit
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
  }
});

@inject('viewStore')
class FlowSettings extends React.Component {

  toLocaleKey(prefix, key) {
    return `${prefix}${localeMapping[key] || key}`;
  }

  filterPLCategories = (option) => {
    const { data } = this.props;
    return option.flowType.split(',').includes(data.type)
      && (!option.cashFlow || option.cashFlow.split(',').includes(data.cashFlow))
      && (!option.balanceSheet || option.balanceSheet.split(',').includes(data.balanceSheet));
  };

  filterProfitLossSubcategories = (option) => {
    const { data } = this.props;
    return option.flowType.split(',').includes(data.type)
      && (!option.cashFlow || option.cashFlow.split(',').includes(data.cashFlow))
      && (!option.profitLoss || option.profitLoss.split(',').includes(data.profitLoss))
      && option.balanceSheet === data.balanceSheet;
  };

  filterBSSubcategories = (option) => {
    const { data } = this.props;
    return option.flowType.split(',').includes(data.type)
      && (!option.cashFlow || option.cashFlow.split(',').includes(data.cashFlow))
      && (!option.profitLoss || option.profitLoss.split(',').includes(data.profitLoss))
      && option.balanceSheet === data.balanceSheet;
  };

  render() {

    const {
      classes,
      assemblies,
      data,
      assemblyId,
      template,
      onChange,
      viewStore,
      intl
    } = this.props;

    const plOptions = profitLossOptions.filter(this.filterPLCategories)
    const plSubOptions = profitLossSubcategoryOptions.filter(this.filterProfitLossSubcategories);
    const bsSubOptions = balanceSheetSubcategoryOptions.filter(this.filterBSSubcategories);

    return (
      <React.Fragment>
      <Grid container spacing={24}>
        <Grid item xs={12} sm={6}>
          <TextField
            fullWidth
            autoFocus
            margin="none"
            label={<FormattedMessage id="common.labels.name" />}
            placeholder={intl.formatMessage({ id: 'common.instructions.provideName'})}
            value={ data.name || '' }
            onChange={onChange('name')}
          />
        </Grid>

        <Grid item xs={12} sm={6}>
          <TextField
            fullWidth
            multiline
            rowsMax={4}
            margin="none"
            label={<FormattedMessage id="common.labels.description" />}
              placeholder={intl.formatMessage({ id: 'common.instructions.provideDescription'})}
            // InputLabelProps={{ shrink: true }}
            value={ data.description || '' }
            onChange={onChange('description')}
          />
        </Grid>

        <Grid item xs={12} sm={6}>
          <FormControl>
            <InputLabel shrink={true}><FormattedMessage id="flows.common.type.label" /></InputLabel>
            <RadioGroup
              aria-label="type"
              name="type"
              row={true}
              value={data.type}
              onChange={onChange('type')}
            >
              <FormControlLabel value="inflow" disabled={template === 'predefined'} control={<Radio />} label={<FlowLabel type="inflow"/>} />
              <FormControlLabel value="outflow" disabled={template === 'predefined'} control={<Radio />} label={<FlowLabel type="outflow"/>} />
            </RadioGroup>
          </FormControl>
        </Grid>

        <Grid item xs={12} sm={6} className={classes.flexContainer}>
          <TextField
            fullWidth
            width={150}
            select
            margin="none"
            disabled={!assemblies.length}
            label={<FormattedMessage id="common.labels.assembly" />}
            InputLabelProps={{shrink: true}}
            value={ assemblies.length > 0 ? assemblyId || '' : 'none' }
            onChange={onChange('assemblyId')}
          >
            {assemblies.map(option => (
              <MenuItem key={option.id} value={option.id}>
                {option.name}
              </MenuItem>
            ))}
            {!assemblies.length &&
            <MenuItem value="none">
              <em><FormattedMessage id="flows.addFlow.settings.noAssemblies" /></em>
            </MenuItem>
            }
          </TextField>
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
          <Typography variant="subheading">
            <FormattedMessage id="flows.common.cashFlow.label" />
            <HelpIcon placement="right" text={<FormattedMessage id="flows.common.cashFlow.definition" />} />
          </Typography>
        </Grid>
        <Grid item xs={12}>
          <Grid container spacing={8} alignItems="flex-end" wrap="nowrap">
            <Grid item>
              <Avatar aria-label="Financial Statement Configuration" className={classes.avatar}>
                <img src={FSIcon} className={classes.icon}/>
              </Avatar>
            </Grid>
            <Grid item xs={11} sm={5}>
              <TextField
                fullWidth
                select
                margin="none"
                label={<FormattedMessage id="flows.common.category.label" />}
                placeholder={intl.formatMessage({ id: 'common.instructions.selectOption'})}
                InputLabelProps={{ shrink: true }}
                disabled={template === 'predefined'}
                value={ data.cashFlow || '' }
                onChange={onChange('cashFlow')}
              >
                {cashFlowOptions.map((option) => (
                  <MenuItem key={`cash-flow-option-${option}`} value={option}><FormattedMessage id={this.toLocaleKey('flows.common.cashFlow.', option)} /></MenuItem>
                ))}
              </TextField>
            </Grid>
          </Grid>
        </Grid>

        {/*Row 3*/}
        <Grid item xs={12} className={classes.fsLabel}>
          <Typography variant="subheading">
            <FormattedMessage id="flows.common.balanceSheet.label" />
            <HelpIcon placement="right" text={<FormattedMessage id="flows.common.balanceSheet.definition" />} />
          </Typography>
        </Grid>
        <Grid item xs={12} sm={6}>
          <Grid container spacing={8} alignItems="flex-end" wrap="nowrap">
            <Grid item>
              <Avatar aria-label="Financial Statement Configuration" className={classes.avatar}>
                <img src={FSIcon} className={classes.icon}/>
              </Avatar>
            </Grid>
            <Grid item xs>

              <TextField
                fullWidth
                select
                margin="none"
                label={<FormattedMessage id="flows.common.category.label" />}
                placeholder={intl.formatMessage({ id: 'common.instructions.selectOption'})}
                InputLabelProps={{ shrink: true }}
                disabled={template === 'predefined'}
                value={ data.balanceSheet || '' }
                onChange={onChange('balanceSheet')}
              >
                {balanceSheetOptions.map((option) => (
                  <MenuItem key={`bs-option-${option}`} value={option}><FormattedMessage id={this.toLocaleKey('flows.common.balanceSheet.', option)} /></MenuItem>
                ))}
              </TextField>
            </Grid>
          </Grid>
        </Grid>

        <Grid item xs={12} sm={6}>
          <TextField
            fullWidth
            select
            margin="none"
            label={<FormattedMessage id="flows.common.subcategory.label" />}
            placeholder={intl.formatMessage({ id: 'common.instructions.selectOption'})}
            InputLabelProps={{ shrink: true }}
            disabled={template === 'predefined'}
            value={ data.balanceSheetSubcategory || 'none' }
            onChange={onChange('balanceSheetSubcategory')}
          >
            { bsSubOptions.length > 0 &&
            bsSubOptions.map((option) => (
              <MenuItem key={`bs-cat-option-${option.id}`} value={option.id}>{option.name}</MenuItem>
            ))}

            { !bsSubOptions.length &&
            <MenuItem value="none">
              <em><FormattedMessage id="flows.addFlow.settings.noOptions" /></em>
            </MenuItem>
            }
          </TextField>
        </Grid>

        {/*Row 2*/}
        <Grid item xs={12} className={classes.fsLabel}>
          <Typography variant="subheading">
            <FormattedMessage id="flows.common.profitLoss.label" />
            <HelpIcon placement="right" text={<FormattedMessage id="flows.common.profitLoss.definition" />} />
          </Typography>
        </Grid>
        <Grid item xs={12} sm={6}>
          <Grid container spacing={8} alignItems="flex-end" wrap="nowrap">
            <Grid item>
              <Avatar aria-label="Financial Statement Configuration" className={classes.avatar}>
                <img src={FSIcon} className={classes.icon}/>
              </Avatar>
            </Grid>
            <Grid item xs>
              <TextField
                fullWidth
                select
                margin="none"
                label={<FormattedMessage id="flows.common.category.label" />}
                placeholder={intl.formatMessage({ id: 'common.instructions.selectOption'})}
                InputLabelProps={{ shrink: true }}
                disabled={template === 'predefined'}
                value={ data.profitLoss || '' }
                onChange={onChange('profitLoss')}
              >
                {plOptions.map((option) => (
                  <MenuItem key={`profit-loss-option-${option.id}`} value={option.id}>{option.name}</MenuItem>
                ))}
              </TextField>
            </Grid>
          </Grid>
        </Grid>

        <Grid item xs={12} sm={6}>
          <TextField
            fullWidth
            select
            margin="none"
            label={<FormattedMessage id="flows.common.subcategory.label" />}
            placeholder={intl.formatMessage({ id: 'common.instructions.selectOption'})}
            InputLabelProps={{ shrink: true }}
            disabled={template === 'predefined'}
            value={ data.profitLossSubcategory || 'none' }
            onChange={onChange('profitLossSubcategory')}
          >
            { plSubOptions.length > 0 &&
            plSubOptions.map((option) => (
              <MenuItem key={`profit-loss-cat-option-${option.id}`} value={option.id}>{option.name}</MenuItem>
            ))}
            { !plSubOptions.length &&
            <MenuItem value="none">
              <em><FormattedMessage id="flows.addFlow.settings.noOptions" /></em>
            </MenuItem>
            }
          </TextField>
        </Grid>

      </Grid>
      </React.Fragment>
    )
  }
}

FlowSettings.propTypes = {
  data: PropTypes.object.isRequired,
  assemblyId: PropTypes.string,
  template: PropTypes.string,
  selected: PropTypes.object,
  assemblies: PropTypes.arrayOf(PropTypes.object).isRequired,
  onChange: PropTypes.func.isRequired
};

export default compose(
  withStyles(styles),
  injectIntl
)(FlowSettings);
