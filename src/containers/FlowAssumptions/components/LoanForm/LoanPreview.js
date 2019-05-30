import React, { useCallback } from 'react';
import { makeStyles } from '@material-ui/styles';
import { FormattedNumber } from 'react-intl';
import Paper from '@material-ui/core/Paper';
import Typography from '@material-ui/core/Typography';
import Grid from '@material-ui/core/Grid';
import Divider from '@material-ui/core/Divider';
import { ResponsiveContainer, ComposedChart, Line, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from 'recharts';

const ZERO_PLACEHOLDER = '—';

const useStyles = makeStyles(theme => ({
  divider: {
    margin: `${theme.spacing.unit}px 0`
  },
  customTooltip: {
    background: theme.palette.common.white,
    border: `1px solid ${theme.palette.grey[300]}`,
    borderRadius: 3,
    boxShadow: theme.shadows[2]
  },
  customTooltipHeader: {
    background: theme.palette.grey[100],
    padding: `${theme.spacing.unit / 2}px ${theme.spacing.unit}px`,
    borderBottom: `1px solid ${theme.palette.grey[300]}`
  },
  customTooltipBody: {
    padding: `${theme.spacing.unit / 2}px ${theme.spacing.unit}px`,
    '& > li': {
      marginTop: theme.spacing.unit / 4,
      marginBottom: theme.spacing.unit / 4
    }
  },
  customTooltipValue: {
    paddingLeft: theme.spacing.unit / 2,
    fontWeight: theme.typography.fontWeightMedium
  },
  customTooltipShape: {
    display: 'inline-block',
    borderRadius: '50%',
    width: 10,
    height: 10,
    marginRight: theme.spacing.unit
  }
}));

const BigNumber = ({ value, zero = 0,...props }) => {
  return (
    <Typography variant="h6">
      {value ? <FormattedNumber value={value} {...props} /> : zero}
    </Typography>
  );
}

const DollarAmount = v => <FormattedNumber value={v} format="currency" />

const getLoanChartSeries = (schedule) => {

  return schedule.map((s, index) => ({
    Principal: s.principal,
    Interest: s.interest,
    Balance: s.balance,
    name: `M${index + 1}`
  }));
};

const defaultFormatter = value => (
  Array.isArray(value) ?
    value.join(' ~ ') :
    value
);

const customTickLabel = ({x, y, payload: { value }}) => {
  return (<g transform={`translate(${x},${y})`}>
    <text x={0} y={0} dy={12} fontSize={10} textAnchor="end" fill="#666" textAnchor="middle">{value}</text>
  </g>);
}

export default function LoanPreview({
  data,
  ...props
}) {

  const classes = useStyles();
  let {
    periodInterestRate = 0,
    // monthlyInterestRate = 0,
    totalInterest = 0,
    periodPayment = 0,
    totalPayments = 0,
    schedule = []
  } = data || {};
  const loanChartSeries = getLoanChartSeries(schedule)

  const CustomTooltip = useCallback((props) => {
    const { active, payload, label, separator, formatter } = props;
    if (active) {
      return (
        <div className={classes.customTooltip}>
          <div className={classes.customTooltipHeader}>{label}</div>
          <ul className={classes.customTooltipBody}>
            {
              (payload||[]).map((entry, i) => {
                const finalFormatter = entry.formatter || formatter || defaultFormatter;
                let { name, value } = entry;
                if (finalFormatter) {
                  const formatted = finalFormatter(value, name, entry, i);
                  if (Array.isArray(formatted)) {
                    [value, name] = formatted;
                  } else {
                    value = formatted;
                  }
                }

                return (
                  <li className="recharts-tooltip-item" key={`tooltip-item-${i}`}>
                    <span className={classes.customTooltipShape} style={{ background: entry.color }} />
                    <span className="recharts-tooltip-item-name">{name}</span>
                    <span className="recharts-tooltip-item-separator">{separator}</span> 
                    <span className={classes.customTooltipValue}>{value}</span>
                    <span className="recharts-tooltip-item-unit">{entry.unit || ''}</span>
                  </li>
                );
              })
            }
          </ul>
        </div>
      );
    }
    return null;
  });

  return (
    <Paper {...props}>
      <Grid container spacing={8}>
        <Grid item xs={12} sm={6} md={3}>
          <Typography variant="caption">
            Total Payments:{' '}
            <BigNumber format="currency" value={totalPayments} zero={ZERO_PLACEHOLDER} />
          </Typography>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Typography variant="caption">
            Periodic Payment:
            <BigNumber format="currency" value={periodPayment} zero={ZERO_PLACEHOLDER} />
          </Typography>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Typography variant="caption">
            Total Interest:{' '}
            <BigNumber format="currency" value={totalInterest} zero={ZERO_PLACEHOLDER} />
          </Typography>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Typography variant="caption">
            Periodic Interest Rate:{' '}
            <BigNumber format="percent" value={periodInterestRate} zero={ZERO_PLACEHOLDER} />
          </Typography>
        </Grid>
        {/* <Grid item sm={2}>
        <Typography variant="caption">
          Monthly Interest Rate:{' '}
          <BigNumber format="percent" value={monthlyInterestRate} />
        </Typography>
      </Grid> */}
      </Grid>

      <Divider className={classes.divider} />

      <ResponsiveContainer width="100%" height={250}>
        <ComposedChart data={loanChartSeries}
          margin={{ top: 20, bottom: 20 }}>
          <CartesianGrid strokeDasharray="3 3" vertical={false} />
          <XAxis dataKey="name" interval="preserveStartEnd" tick={customTickLabel} />
          <YAxis yAxisId="left" hide />
          <YAxis yAxisId="right" hide orientation="right" />
          <Tooltip isAnimationActive={false} content={<CustomTooltip />} />
          <Legend iconType="circle" iconSize={10} />
          <Bar yAxisId="left" stackId="payment" dataKey="Principal" _legendType="circle" barSize={20} fill="#00e396" isAnimationActive={false} formatter={DollarAmount} />
          <Bar yAxisId="left" stackId="payment" dataKey="Interest" _legendType="circle" barSize={20} fill="#008ffb" isAnimationActive={false} formatter={DollarAmount} />
          <Line yAxisId="right" type="linear" dataKey="Balance" _legendType="circle" stroke="#ff7300" dot={false} isAnimationActive={false} activeDot={{ r: 3 }} dot={false} strokeWidth={2} formatter={DollarAmount} />
        </ComposedChart>
      </ResponsiveContainer>
    
    </Paper>
  );
}
