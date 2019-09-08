import React from 'react';
import PropTypes from 'prop-types';
import { FormattedNumber } from 'react-intl';

import { BarChart, Bar, Tooltip, Cell } from 'recharts';
import { CustomTooltip } from 'core/helpers/charts';
// import MuiTooltip from '@material-ui/core/Tooltip';

const PillBar = props => {
  const { fill, x, y, width, height } = props;

  return (
    <rect
      x={x}
      y={y + height / 2}
      width={width}
      height={height}
      fill={fill}
      stroke="none"
      ry={2}
      rx={2}
    />
  );
};

PillBar.propTypes = {
  fill: PropTypes.string,
  x: PropTypes.number,
  y: PropTypes.number,
  width: PropTypes.number,
  height: PropTypes.number
};

const parseChartData = data => {
  return data.slice(0, 12).map((p, index) => ({
    label: `Y${Math.floor(index / 12) + 1} M${index + 1}`,
    // index: 1,
    value: p
  }));
};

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
  const chartData = parseChartData(data);

  return (
    <div>
      <BarChart
        barSize={4}
        width={100}
        height={20}
        data={chartData}
        margin={{
          top: 0,
          bottom: 10,
          left: 0,
          right: 0
        }}
      >
        <Bar dataKey="value" minPointSize={4} shape={<PillBar />}>
          {data.map((entry, index) => (
            <Cell
              cursor="pointer"
              fill={entry > 0 ? '#82ca9d' : 'lightgray'}
              key={`cell-${index}`}
            />
          ))}
        </Bar>
        <Tooltip
          cursor={{ strokeDasharray: '3 3' }}
          wrapperStyle={{ zIndex: 100 }}
          isAnimationActive={false}
          content={<CustomTooltip transform={transformTooltipPayload} />}
          // content={renderTooltip}
        />
      </BarChart>
    </div>
  );
};

SeasonalityChart.propTypes = {
  data: PropTypes.arrayOf(PropTypes.number)
};
export default SeasonalityChart;
