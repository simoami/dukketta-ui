import React from 'react';
import cn from 'classnames';
import { makeStyles } from '@material-ui/styles';
import { styles as inputStyles } from '@material-ui/core/Input/Input'; // this is highlighted by IDE for some reason
import FormControl from '@material-ui/core/FormControl';
import InputLabel from '@material-ui/core/InputLabel';
import FormHelperText from '@material-ui/core/FormHelperText';

const useStyles = makeStyles(theme => ({
  field: {
    ...inputStyles(theme).formControl,
    fontWeight: 'inherit',
    // fontFamily: theme.typography.fontFamily,
    color: theme.palette.text.primary,
    // fontSize: theme.typography.pxToRem(16),
    // lineHeight: '1.1875em', // Reset (19px), match the native input line-height
    cursor: 'text',
    display: 'inline-flex',
    alignItems: 'center',
    padding: `${8 - 2}px 0 ${8 - 1}px`,
    boxSizing: 'content-box'
  },
  marginDense: {
    paddingTop: 4 - 1
  }
}));

const DisplayField = ({
  label,
  InputLabelProps,
  FormHelperProps,
  children,
  margin,
  helperText,
  ...props
}) => {
  const classes = useStyles();
  return (
    <FormControl margin={margin} {...props}>
      <InputLabel shrink {...InputLabelProps}>
        {label}
      </InputLabel>
      <div
        className={cn(classes.field, {
          [classes.marginDense]: margin === 'dense'
        })}
      >
        {children}
      </div>
      {helperText && (
        <FormHelperText {...FormHelperProps}>{helperText}</FormHelperText>
      )}
    </FormControl>
  );
};

export default DisplayField;
