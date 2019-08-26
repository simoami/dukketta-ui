import React from 'react';
import PropTypes from 'prop-types';
import { FormattedNumber } from 'react-intl';

import {
  ScatterChart,
  Scatter,
  XAxis,
  YAxis,
  ZAxis,
  Tooltip,
  Cell
} from 'recharts';
import { CustomTooltip } from 'core/helpers/charts';

const parseChartData = data => {
  return data.slice(0, 12).map((p, index) => ({
    label: `Y${Math.floor(index / 12) + 1} M${index + 1}`,
    index: 1,
    value: p
  }));
};
const parseDomain = data => [
  0,
  Math.max(Math.max.apply(null, data.map(entry => entry.value)))
];

const transformTooltipPayload = payload => {
  const { payload: p } = payload[0];
  return [
    {
      name: p.label,
      value: <FormattedNumber format="percent" value={p.value / 100} />
    }
  ];
};

const SeasonalityChart = ({ data }) => {
  const domain = parseDomain(data);
  const range = [30, 100];
  const chartData = parseChartData(data);

  return (
    <div>
      <ScatterChart
        width={140}
        height={20}
        margin={{
          top: 10
        }}
      >
        <XAxis
          type="category"
          dataKey="label"
          interval={0}
          tick={false}
          tickLine={false}
          axisLine={false}
        />
        <YAxis
          type="number"
          dataKey="index"
          height={0}
          width={0}
          tick={false}
          tickLine={false}
          axisLine={false}
        />
        <ZAxis type="number" dataKey="value" domain={domain} range={range} />
        <Tooltip
          cursor={{ strokeDasharray: '3 3' }}
          wrapperStyle={{ zIndex: 100 }}
          isAnimationActive={false}
          content={<CustomTooltip transform={transformTooltipPayload} />}
          // content={renderTooltip}
        />
        <Scatter data={chartData} shape="square" fill="#8884d8">
          {data.map((entry, index) => (
            <Cell
              key={`cell-${index}`}
              fill={entry > 0 ? '#8884d8' : 'lightgrey'}
            />
          ))}
        </Scatter>
      </ScatterChart>
    </div>
  );
};

SeasonalityChart.propTypes = {
  data: PropTypes.arrayOf(PropTypes.number)
};
export default SeasonalityChart;
