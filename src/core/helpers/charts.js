import React from 'react';
import { makeStyles } from '@material-ui/styles';

const useStyles = makeStyles(theme => ({
  customTooltip: {
    background: theme.palette.common.white,
    border: `1px solid ${theme.palette.grey[300]}`,
    borderRadius: 3,
    boxShadow: theme.shadows[2]
  },
  customTooltipHeader: {
    background: theme.palette.grey[100],
    padding: theme.spacing(0.5, 1),
    borderBottom: `1px solid ${theme.palette.grey[300]}`
  },
  customTooltipBody: {
    padding: theme.spacing(0.5, 1),
    '& > li': {
      marginTop: theme.spacing(1 / 4),
      marginBottom: theme.spacing(1 / 4)
    }
  },
  customTooltipValue: {
    paddingLeft: theme.spacing(1 / 2),
    fontWeight: theme.typography.fontWeightMedium
  },
  customTooltipShape: {
    display: 'inline-block',
    borderRadius: '50%',
    width: 10,
    height: 10,
    marginRight: theme.spacing(1)
  }
}));

const defaultFormatter = value =>
  Array.isArray(value) ? value.join(' ~ ') : value;

export const CustomTooltip = props => {
  const classes = useStyles();

  const {
    active,
    payload,
    label,
    separator,
    formatter,
    transform = p => p
  } = props;
  if (active) {
    const transformedPayload = transform(payload);
    return (
      <div className={classes.customTooltip}>
        {label != null && (
          <div className={classes.customTooltipHeader}>{label}</div>
        )}
        <ul className={classes.customTooltipBody}>
          {(transformedPayload || []).map((entry, i) => {
            const finalFormatter =
              entry.formatter || formatter || defaultFormatter;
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
                <span
                  className={classes.customTooltipShape}
                  style={{ background: entry.color }}
                />
                <span className="recharts-tooltip-item-name">{name}</span>
                <span className="recharts-tooltip-item-separator">
                  {separator}
                </span>
                <span className={classes.customTooltipValue}>{value}</span>
                <span className="recharts-tooltip-item-unit">
                  {entry.unit || ''}
                </span>
              </li>
            );
          })}
        </ul>
      </div>
    );
  }
  return null;
};
