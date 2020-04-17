import React from 'react'
import PropTypes from 'prop-types'
import cn from 'classnames'
import { makeStyles } from '@material-ui/core'
import { FieldDescription } from './FieldDescription'
import { FieldWrapper } from './FieldWrapper'
import { FieldControlState } from './FieldControlState'
import { DisabledReason } from './DisabledReason'

const useStyles = makeStyles(theme => ({
  root: {
    display: 'flex',
    flexDirection: 'column',
    position: 'relative',
    flex: '1 1 0%',
  },
  alignRight: {
    color: 'rgb(100, 85, 116)',
    alignItems: 'flex-end',
  },
  fieldWrapper: {
    display: 'flex',
    alignItems: 'center',
    flex: '1 1 0%',
  },
}))

const ControlWrapper = ({ alignRight, children }) => {
  const classes = useStyles()
  return <div className={cn(classes.root, { [classes.alignRight]: alignRight })}>{children}</div>
}
export const PanelField = (props) => {
  const {
    name,
    className,
    controlClassName,
    alignRight = false,
    inline = true,
    highlighted,
    required = false,
    visible: visibleProp = true,
    disabled: disabledProp,
    disabledReason,
    error,
    field: control,
    flexibleControlStateSize,
    label,
    help,
    isSaving,
    isSaved,
    // stacked,
    children,
  } = props

  const classes = useStyles()
  const id = name ? `id-${name}` : undefined
  const visible = typeof visibleProp === 'function' ? visibleProp(props) : visibleProp
  let disabled = typeof disabledProp === 'function' ? disabledProp(props) : disabledProp
  const controlProps = { id, error: null }
  if (control) {
    if (typeof disabled === 'undefined' && typeof control.props.disabled !== 'undefined') {
      disabled = control.props.disabled
    }
    controlProps.disabled = disabled
    controlProps.className = cn(controlClassName, control.props.className)
    const propsToCopy = ['checked', 'name', 'onChange', 'value', 'inputRef', 'placeholder']
    propsToCopy.forEach((key) => {
      if (typeof control.props[key] === 'undefined' && typeof props[key] !== 'undefined') {
        controlProps[key] = props[key]
      }
    })
  }
  // const errorState = error ? <DisabledReason error={error} /> : null
  const controlState = <FieldControlState error={!disabled ? error : null} isSaving={isSaving} isSaved={isSaved} flexibleControlStateSize={flexibleControlStateSize} />

  return visible ? (
    <FieldWrapper className={className} inline={inline} highlighted={highlighted}>
      {(label || help) && (
        <FieldDescription inline={inline} htmlFor={id} primary={label} secondary={help} required={required} disabled={disabled} />
      )}
      <div className={classes.fieldWrapper}>
        {control && <ControlWrapper alignRight={alignRight}>{React.cloneElement(control, controlProps)}</ControlWrapper>}
        {(disabled && disabledReason) ? <DisabledReason text={disabledReason} /> : null}
        {children}
        {controlState}
      </div>
    </FieldWrapper>
  ) : null
}

PanelField.propTypes = {
  name: PropTypes.string,
  className: PropTypes.string,
  controlClassName: PropTypes.string,
  alignRight: PropTypes.bool,
  inline: PropTypes.bool,
  highlighted: PropTypes.bool,
  required: PropTypes.bool,
  visible: PropTypes.oneOfType([
    PropTypes.bool,
    PropTypes.func,
  ]),
  disabled: PropTypes.oneOfType([
    PropTypes.bool,
    PropTypes.func,
  ]),
  disabledReason: PropTypes.string,
  error: PropTypes.oneOfType([
    PropTypes.object,
    PropTypes.string,
  ]),
  flexibleControlStateSize: PropTypes.bool,
  field: PropTypes.element,
  label: PropTypes.oneOfType([
    PropTypes.element,
    PropTypes.string,
  ]),
  help: PropTypes.oneOfType([
    PropTypes.element,
    PropTypes.string,
  ]),
  // placeholder: PropTypes.string,
  isSaving: PropTypes.bool,
  isSaved: PropTypes.bool,
  // stacked: PropTypes.bool,
  children: PropTypes.node,
}

/*
FieldFromConfig
{
  "highlighted": false,
  "webhookDisabled": true,
  "field": {
    "name": "isAlertable",
    "type": "boolean",
    "label": "Alert Rule Action",
    "disabled": "ƒ disabled() {}",
    "disabledReason": "Cannot enable alert rule action without a webhook url",
    "help": "<span />"
  }
}
*/

/*
FieldFromConfig
{
  "highlighted": false,
  "webhookDisabled": true,
  "field": {
    "name": "name",
    "type": "string",
    "required": true,
    "placeholder": "e.g. My Integration",
    "label": "Name",
    "help": "Human readable name of your Integration."
  }
}
TextField
{
  "highlighted": false,
  "webhookDisabled": true,
  "name": "name",
  "type": "string",
  "required": true,
  "placeholder": "e.g. My Integration",
  "label": "Name",
  "help": "Human readable name of your Integration."
}
Field
{
  "id": "name",
  "name": "name",
  "flexibleControlStateSize": false,
  "disabled": false,
  "features": [],
  "highlighted": false,
  "webhookDisabled": false,
  "type": "text",
  "required": true,
  "placeholder": "e.g. My Integration",
  "label": "Name",
  "help": "Human readable name of your Integration.",
  "field": "ƒ field() {}",
  "children": "ƒ () {}",
  "alignRight": true,
  "inline": true,
  "visible": true
}
*/
