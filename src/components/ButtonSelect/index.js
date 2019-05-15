import React from 'react';
import { makeStyles } from '@material-ui/styles';
import Tabs from '@material-ui/core/Tabs';
import Tab from '@material-ui/core/Tab';
import { PropTypes } from 'prop-types';

const useStyles = makeStyles(theme => ({
  tabsRoot: {},
  tabsFlexContainer: {
    paddingTop: theme.spacing.unit / 4,
    paddingBottom: theme.spacing.unit / 2
  },
  tabsIndicator: {
    display: 'none'
  },
  tabRoot: {
    textTransform: 'initial',
    minWidth: 72,
    fontWeight: theme.typography.fontWeightRegular,
    marginRight: theme.spacing.unit,
    border: '1px solid  rgba(0,0,0,0.2)',
    borderRadius: theme.shape.borderRadius,
    transition: 'all .25s ease-out',
    '&:not($tabSelected):hover': {
      // color: "#40a9ff",
      transform: 'translateY(-0.1em)',
      boxShadow: '0 3px 5px rgba(0,0,0,.04), 0 6px 14px rgba(0,0,0,.005)',
      opacity: 1
    },
    '&:last-child': {
      marginRight: 0
    },
    '&$tabSelected': {
      fontWeight: theme.typography.fontWeightMedium,
      color: theme.palette.primary.main,
      borderColor: theme.palette.primary.main,
      borderWidth: 2
    },
    '&:focus': {
      // color: '#40a9ff'
    }
  },
  tabSelected: {},
  typography: {
    padding: theme.spacing.unit * 3
  }
}));

function ButtonSelect({ values, value, labelKey = 'label', valueKey = 'value', disabled = false, ...props }) {
  const classes = useStyles();
  const isDefined = v => typeof v !== 'undefined';

  return (
    <Tabs
      value={value}
      classes={{
        root: classes.tabsRoot,
        indicator: classes.tabsIndicator,
        flexContainer: classes.tabsFlexContainer
      }}
      {...props}
    >
      {
        values.map((v) => (
          <Tab
            key={`button-select-item-${v[valueKey]}`}
            value={v[valueKey]}
            disabled={disabled || v.disabled}
            classes={{ root: classes.tabRoot, selected: classes.tabSelected }}
            label={isDefined(v[labelKey]) ? v[labelKey] : v[valueKey]}
          />
        ))
      }
    </Tabs>
  );
}

ButtonSelect.propTypes = {
  classes: PropTypes.object,
  values: PropTypes.arrayOf(PropTypes.shape({
    value: PropTypes.any,
    label: PropTypes.any
  })),
  value: PropTypes.any,
  valueKey: PropTypes.string,
  labelKey: PropTypes.string,
  variant: PropTypes.oneOf(['standard', 'scrollable', 'fullWidth']),
  disabled: PropTypes.bool,
  onChange: PropTypes.func
}
export default ButtonSelect;
