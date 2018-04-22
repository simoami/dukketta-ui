import React                  from 'react';
import PropTypes              from 'prop-types';

// Components
import { FormattedMessage, injectIntl }   from 'react-intl';
import Grid                   from 'material-ui/Grid';
import TextField              from 'material-ui/TextField';
import Typography             from 'material-ui/Typography';
import { MenuItem  }          from 'material-ui/Menu';
import Radio, { RadioGroup }  from 'material-ui/Radio';
import { FormControl, FormControlLabel } from 'material-ui/Form';
import { InputLabel, InputAdornment }  from 'material-ui/Input';
import FlowLabel              from 'components/FlowLabel';

// Cash Flow
const cashFlowOptions = ['operating', 'investing', 'financing'];

// Profit & Loss
const profitLossOptions = ['direct', 'indirect', 'other', 'taxes', 'after-tax', 'dividends'];

// Balance Sheet
const balanceSheetOptions = ['assets', 'liabilities', 'equity', 'retained-earnings'];

const localeMapping = {
  'retained-earnings': 'retainedEarnings',
  'after-tax': 'afterTax'
};

class FlowSettings extends React.Component {

  toLocaleKey(prefix, key) {
    return `${prefix}${localeMapping[key] || key}`;
  }

  render() {

    const {
      assemblies,
      data,
      onChange,
      intl
    } = this.props;

    return (
      <Grid container spacing={24}>
        <Grid item xs={12} md={6}>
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

        <Grid item xs={12} md={6}>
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

        <Grid item xs={12} md={6}>
          <FormControl>
            <InputLabel shrink={true}><FormattedMessage id="flows.common.type.label" /></InputLabel>
            <RadioGroup
              aria-label="type"
              name="type"
              row={true}
              value={data.type}
              onChange={onChange('type')}
            >
              <FormControlLabel value="inflow" disabled={data.template === 'predefined'} control={<Radio />} label={<FlowLabel type="inflow"/>} />
              <FormControlLabel value="outflow" disabled={data.template === 'predefined'} control={<Radio />} label={<FlowLabel type="outflow"/>} />
            </RadioGroup>
          </FormControl>
        </Grid>

        <Grid item xs={12} md={6}>
          <TextField
            fullWidth
            select
            margin="none"
            label={<FormattedMessage id="flows.common.cashFlow.label" />}
            placeholder={intl.formatMessage({ id: 'common.instructions.selectOption'})}
            InputLabelProps={{ shrink: true }}
            value={ data.cashFlow || '' }
            onChange={onChange('cashFlow')}
          >
            {cashFlowOptions.map((option) => (
              <MenuItem key={`type-option-${option}`} value={option}><FormattedMessage id={this.toLocaleKey('flows.common.cashFlow.', option)} /></MenuItem>
            ))}
          </TextField>
        </Grid>

        <Grid item xs={12} md={6}>
          <TextField
            fullWidth
            select
            margin="none"
            label={<FormattedMessage id="flows.common.profitLoss.label" />}
            placeholder={intl.formatMessage({ id: 'common.instructions.selectOption'})}
            InputLabelProps={{ shrink: true }}
            value={ data.profitLoss || '' }
            onChange={onChange('profitLoss')}
          >
            {profitLossOptions.map((option) => (
              <MenuItem key={`profit-loss-option-${option}`} value={option}><FormattedMessage id={this.toLocaleKey('flows.common.profitLoss.', option)} /></MenuItem>
            ))}
          </TextField>
        </Grid>

        <Grid item xs={12} md={6}>
          <TextField
            fullWidth
            select
            margin="none"
            label={<FormattedMessage id="flows.common.balanceSheet.label" />}
            placeholder={intl.formatMessage({ id: 'common.instructions.selectOption'})}
            InputLabelProps={{ shrink: true }}
            value={ data.balanceSheet || '' }
            onChange={onChange('balanceSheet')}
          >
            {balanceSheetOptions.map((option) => (
              <MenuItem key={`type-option-${option}`} value={option}><FormattedMessage id={this.toLocaleKey('flows.common.balanceSheet.', option)} /></MenuItem>
            ))}
          </TextField>
        </Grid>

        <Grid item xs={12} md={6}>
          <TextField
            fullWidth
            type="number"
            margin="none"
            label={<FormattedMessage id="flows.common.unitPrice.label" />}
            InputLabelProps={{ shrink: true }}
            InputProps={{
              endAdornment: <InputAdornment position="end" disableTypography><Typography variant="caption">USD</Typography></InputAdornment>
            }}
            value={String(data.unitPrice) || '0'}
            onChange={onChange('unitPrice')}
          />
        </Grid>

        <Grid item xs={12} md={6}>
          <TextField
            disabled={!(data.balanceSheet === 'assets' && data.cashFlow === 'investing' && data.profitLoss === 'indirect')}
            fullWidth
            type="number"
            margin="none"
            label={<FormattedMessage id="flows.common.assetUsefulLife.label" />}
            InputLabelProps={{ shrink: true }}
            InputProps={{
              endAdornment: <InputAdornment position="end" disableTypography><Typography variant="caption">months</Typography></InputAdornment>
            }}
            value={String(data.assetUsefulLife) || '0'}
            onChange={onChange('assetUsefulLife')}
          />
        </Grid>

        <Grid item xs={12} md={6}>
          <TextField
            fullWidth
            width={150}
            select
            margin="none"
            label={<FormattedMessage id="common.labels.assembly" />}
            InputLabelProps={{shrink: true}}
            value={ data.assemblyId || '' }
            onChange={onChange('assemblyId')}
          >
            {assemblies.map(option => (
              <MenuItem key={option.id} value={option.id}>
                {option.name}
              </MenuItem>
            ))}
          </TextField>
        </Grid>
      </Grid>
    )
  }
}

FlowSettings.propTypes = {
  data: PropTypes.object.isRequired,
  assemblies: PropTypes.arrayOf(PropTypes.object).isRequired,
  onChange: PropTypes.func.isRequired
};

export default injectIntl(FlowSettings);
