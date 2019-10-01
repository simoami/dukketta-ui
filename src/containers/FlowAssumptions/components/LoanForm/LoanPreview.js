import React from 'react';
import { makeStyles } from '@material-ui/styles';
import { FormattedNumber } from 'react-intl';
import Paper from '@material-ui/core/Paper';
import Typography from '@material-ui/core/Typography';
import Grid from '@material-ui/core/Grid';
import Divider from '@material-ui/core/Divider';
import numeral from 'numeral';
import {
  ResponsiveContainer,
  ComposedChart,
  Line,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend
} from 'recharts';
import { CustomTooltip } from 'core/helpers/charts';

const ZERO_PLACEHOLDER = '—';

const useStyles = makeStyles(theme => ({
  bigNumber: {
    fontFamily: theme.typography.number.fontFamily
  },
  divider: {
    margin: theme.spacing(1, 0)
  }
}));

const BigNumber = ({ value, zero, format }) => {
  const classes = useStyles();
  let f = format;

  if (format === 'currency') {
    f = '($0,0.00)';
  } else if (format === 'currency-auto') {
    f = '($0[.]00a)';
  } else if (format === 'percent') {
    f = '(0[.]00%)';
  } else if (format === 'percent-unit') {
    f = '(0[.]000%)';
  }
  return (
    <Typography variant="h5" className={classes.bigNumber}>
      {value > 0 || typeof zero == 'undefined'
        ? numeral(value).format(f)
        : zero}
    </Typography>
  );
};

const DollarAmount = v => <FormattedNumber value={v} format="currency" />;

const getLoanChartSeries = schedule => {
  return schedule.map((s, index) => ({
    Principal: s.principal,
    Interest: s.interestAccrued,
    Balance: s.balance,
    name: `M${index + 1}`
  }));
};

const customTickLabel = ({ x, y, payload: { value } }) => {
  return (
    <g transform={`translate(${x},${y})`}>
      <text
        x={0}
        y={0}
        dy={12}
        fontSize={10}
        textAnchor="end"
        fill="#666"
        textAnchor="middle"
      >
        {value}
      </text>
    </g>
  );
};

export default function LoanPreview({ data, ...props }) {
  const classes = useStyles();
  let {
    periodInterestRate = 0,
    // monthlyInterestRate = 0,
    totalInterest = 0,
    periodPayment = 0,
    totalPayments = 0,
    schedule = []
  } = data || {};
  const loanChartSeries = getLoanChartSeries(schedule);

  return (
    <Paper {...props}>
      <Grid container spacing={1}>
        <Grid item xs={12} sm={6} md={3}>
          <Typography variant="caption">
            Total Payments
            <BigNumber
              format="currency-auto"
              value={totalPayments}
              zero={ZERO_PLACEHOLDER}
            />
          </Typography>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Typography variant="caption">
            Periodic Payment
            <BigNumber
              format="currency-auto"
              value={periodPayment}
              zero={ZERO_PLACEHOLDER}
            />
          </Typography>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Typography variant="caption">
            Total Interest
            <BigNumber
              format="currency-auto"
              value={totalInterest}
              zero={ZERO_PLACEHOLDER}
            />
          </Typography>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Typography variant="caption">
            Periodic Interest Rate
            <BigNumber
              format="percent-unit"
              value={periodInterestRate}
              zero={ZERO_PLACEHOLDER}
            />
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
        <ComposedChart data={loanChartSeries} margin={{ top: 20, bottom: 20 }}>
          <CartesianGrid strokeDasharray="3 3" vertical={false} />
          <XAxis
            dataKey="name"
            interval="preserveStartEnd"
            tick={customTickLabel}
          />
          <YAxis yAxisId="left" hide />
          <YAxis yAxisId="right" hide orientation="right" />
          <Tooltip isAnimationActive={false} content={<CustomTooltip />} />
          <Legend iconType="circle" iconSize={10} />
          <Bar
            yAxisId="left"
            stackId="payment"
            dataKey="Principal"
            _legendType="circle"
            barSize={20}
            fill="#00e396"
            isAnimationActive={false}
            formatter={DollarAmount}
          />
          <Bar
            yAxisId="left"
            stackId="payment"
            dataKey="Interest"
            _legendType="circle"
            barSize={20}
            fill="#008ffb"
            isAnimationActive={false}
            formatter={DollarAmount}
          />
          <Line
            yAxisId="right"
            type="linear"
            dataKey="Balance"
            _legendType="circle"
            stroke="#ff7300"
            dot={false}
            isAnimationActive={false}
            activeDot={{ r: 3 }}
            dot={false}
            strokeWidth={2}
            formatter={DollarAmount}
          />
        </ComposedChart>
      </ResponsiveContainer>
    </Paper>
  );
}
