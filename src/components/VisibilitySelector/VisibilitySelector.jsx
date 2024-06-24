import React, { useCallback, useState, useMemo } from 'react'
import cn from 'classnames'
import { withStyles } from '@material-ui/core/styles'
import ExpandMoreIcon from '@material-ui/icons/ExpandMore'
import PropTypes from 'prop-types'
import { Button, Select, MenuItem as MuiMenuItem, Menu } from '@material-ui/core'
import compose from '@shopify/react-compose'
import LockOutlinedIcon from '@material-ui/icons/LockOutlined'
import UsersIcon from '@/components/SvgIcons/Users'
import OrganizationIcon from '@/components/SvgIcons/Organization'
import CheckIcon from '@material-ui/icons/Check'
import withOrganization from '../../core/helpers/hoc/withOrganization'

const MenuItem = withStyles((theme) => ({
  root: {
    '&$selected, &$selected:hover': {
      backgroundColor: theme.palette.grey[100],
    },
  },
  selected: {},
}))(MuiMenuItem)

const styles = (theme) => ({
  root: {
    '&.active': {
      background: theme.palette.primary.main[500],
      color: theme.palette.common.white,
      '& svg': {
        fill: theme.palette.common.white,
      },
    },
  },
  container: {
    minWidth: 100,
    // maxWidth: 400,
    [theme.breakpoints.up('sm')]: {
      maxWidth: 200,
    },
    [theme.breakpoints.up('md')]: {
      maxWidth: 220,
    },
    [theme.breakpoints.up('lg')]: {
      maxWidth: 320,
    },
  },
  option: {
    display: 'block',
    fontWeight: 400,
    padding: theme.spacing(0.75, 1.5),
    position: 'relative',
    margin: theme.spacing(0, 0),
    textDecoration: 'none',
    color: theme.palette.text.primary,
    outline: 'none',
    whiteSpace: 'normal',
    '& .primary': {},
    '& .secondary': {
      color: theme.palette.text.secondary,
      fontSize: theme.typography.caption.fontSize,
      clear: 'both',
      display: 'block',
      lineHeight: '16px',
      marginTop: theme.spacing(0.5),
    },
  },
  icon: {
    '& .svg': { fontSize: 16 },
    width: 20,
    height: 20,
    lineHeight: '20px',
    marginRight: theme.spacing(0.5),
  },
  iconPrivate: {
    color: theme.palette.error.main,
  },
  checkIcon: {
    marginLeft: theme.spacing(0.5),
  },
  button: {
    paddingLeft: theme.spacing(1),
    paddingRight: theme.spacing(2.5),
  },
  buttonLabel: {
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    whiteSpace: 'nowrap',
    display: 'flex',
    justifyContent: 'flex-start',
    '& .svg': {
      fontSize: 16,
      marginRight: theme.spacing(0.5),
    },
  },
  buttonTip: {
    position: 'absolute',
    right: theme.spacing(0.5),
    '& .tip': {
      fontSize: 16,
    },
  },
  selectLabel: {
    display: 'flex',
    alignItems: 'center',
    '& .svg': {
      color: theme.standards.colors.gray[600],
      marginRight: theme.spacing(1),
    },
  },
})

const VisibilitySelector = ({
  classes,
  organization,
  component = 'select',
  className,
  value,
  align = 'left',
  onChange,
  ...props
}) => {
  const [anchorEl, setAnchorEl] = useState(null)

  const toggleMenu = useCallback(
    (event) => {
      if (anchorEl) setAnchorEl(null)
      else setAnchorEl(event.currentTarget)
    },
    [anchorEl, setAnchorEl],
  )

  const handleClose = useCallback(() => {
    setAnchorEl(null)
  }, [])

  const handleSelect = useCallback(
    (v) => (e) => {
      if (component === 'select') return
      e.stopPropagation()
      handleClose()
      if (v === value) return
      onChange && onChange(v)
    },
    [value, handleClose, onChange, component],
  )

  const options = useMemo(
    () => [
      {
        value: 'private',
        iconClass: classes.iconPrivate,
        icon: <LockOutlinedIcon className="svg" />,
        label: 'Private',
        description: 'Only you can see this project',
      },
      {
        value: 'team',
        icon: <OrganizationIcon className="svg" />,
        label: 'Team members',
        description: `All members of the ${organization?.name} team can see and edit this project`,
      },
      {
        value: 'collaborators',
        icon: <UsersIcon className="svg" />,
        label: 'Collaborators',
        description: 'Only designated collaborators can see and edit this project',
      },
    ],
    [organization, classes],
  )

  const selected = useMemo(() => options.find((v) => v.value === value), [value, options])

  const menuContent = useMemo(
    () =>
      options.map((data) => (
        <MenuItem
          key={data.value}
          className={classes.option}
          href="#"
          name={data.value}
          value={data.value}
          onClick={handleSelect(data.value)}
        >
          <span className={cn(classes.icon, data.iconClass)}>{data.icon}</span>
          <span className="primary">{data.label}</span>
          {data.value === value ? (
            <span className={cn(classes.icon, classes.checkIcon)}>
              <CheckIcon className="icon" />
            </span>
          ) : null}
          <span className="secondary">{data.description}</span>
        </MenuItem>
      )),
    [classes, value, options, handleSelect],
  )

  const menu = (
    <Menu
      open={Boolean(anchorEl)}
      anchorEl={anchorEl}
      onClose={handleClose}
      anchorOrigin={{ horizontal: align, vertical: 'bottom' }}
      transformOrigin={{ horizontal: align, vertical: 'top' }}
      classes={{ paper: classes.container }}
      getContentAnchorEl={null}
    >
      {menuContent}
    </Menu>
  )

  const buttonLabel = selected ? selected.label : 'Select Visibility'
  const selectLabel = selected ? (
    <div className={classes.selectLabel}>
      {selected.icon}
      {selected.label}
    </div>
  ) : (
    'Select Visibility'
  )

  return component === 'select' ? (
    <Select
      value={value}
      renderValue={() => selectLabel}
      aria-owns={anchorEl ? 'visibility-picker' : null}
      aria-haspopup="true"
      onChange={onChange}
      {...props}
    >
      {menuContent}
    </Select>
  ) : (
    <>
      <Button
        classes={{ root: classes.button, label: classes.buttonLabel }}
        onClick={toggleMenu}
        {...props}
      >
        {selected ? selected.icon : null}
        {buttonLabel}
        <span className={classes.buttonTip}>
          <ExpandMoreIcon className="tip" />
        </span>
      </Button>
      {menu}
    </>
  )
}

VisibilitySelector.propTypes = {
  classes: PropTypes.object.isRequired,
  className: PropTypes.string,
  variant: PropTypes.string,
  align: PropTypes.oneOf(['left', 'center', 'right']),
  component: PropTypes.oneOf(['button', 'select']),
  organization: PropTypes.object,
  value: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  onChange: PropTypes.func,
}

export default compose(withStyles(styles), withOrganization)(VisibilitySelector)
