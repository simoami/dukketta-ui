import React                  from 'react';
import PropTypes              from 'prop-types';

// Components
import { FormattedMessage }   from 'react-intl';
import Grid                   from 'material-ui/Grid';
import TextField              from 'material-ui/TextField';
import Typography             from 'material-ui/Typography';
import { MenuItem  }          from 'material-ui/Menu';
import Radio, { RadioGroup }  from 'material-ui/Radio';
import { FormControl, FormControlLabel } from 'material-ui/Form';
import { InputLabel, InputAdornment }  from 'material-ui/Input';
import FlowLabel              from 'components/FlowLabel';

// Balance Sheet
const balanceSheetOptions = ['assets', 'liabilities', 'equity', 'retained-earnings'];

// Profit & Loss
const profitLossOptions = ['direct', 'indirect','other', 'taxes', 'afterTax', 'dividends'];

// Statement of Cash Flow
const cashFlowOptions = ['operating', 'investing', 'financing'];

const localeMapping = {
  'retained-earnings': 'retainedEarnings'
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
    } = this.props;

    return (
      <Grid container spacing={24}>

        <Grid item xs={12} md={6}>
          <TextField
            fullWidth
            autoFocus
            margin="none"
            label="Name"
            placeholder="Give the flow a name"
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
            label="Summary"
            placeholder="Optionally give a summary"
            // InputLabelProps={{ shrink: true }}
            value={ data.description || '' }
            onChange={onChange('description')}
          />
        </Grid>

        <Grid item xs={12} md={6}>
          <FormControl>
            <InputLabel shrink={true}>Type</InputLabel>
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
            label="Statement of Cash Flow"
            placeholder="Select an option"
            InputLabelProps={{ shrink: true }}
            value={ data.cashFlow || '' }
            onChange={onChange('cashFlow')}
          >
            {cashFlowOptions.map((option) => (
              <MenuItem key={`type-option-${option}`} value={option}><FormattedMessage id={`flows.common.cashFlow.${option}`} /></MenuItem>
            ))}
          </TextField>
        </Grid>

        <Grid item xs={12} md={6}>
          <TextField
            fullWidth
            select
            margin="none"
            label="Profit & Loss"
            placeholder="Select an option"
            InputLabelProps={{ shrink: true }}
            value={ data.profitLoss || '' }
            onChange={onChange('profitLoss')}
          >
            {profitLossOptions.map((option) => (
              <MenuItem key={`profit-loss-option-${option}`} value={option}><FormattedMessage id={`flows.common.profitLoss.${option}`} /></MenuItem>
            ))}
          </TextField>
        </Grid>

        <Grid item xs={12} md={6}>
          <TextField
            fullWidth
            select
            margin="none"
            label="Balance Sheet"
            placeholder="Select an option"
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
            label="Unit Price"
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
            label="Asset Useful Life"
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
            label="Assembly"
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

export default FlowSettings;
