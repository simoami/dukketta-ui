import React, { FC, PropsWithChildren, ReactElement, ReactNode } from 'react'
import PropTypes from 'prop-types'
import cn from 'classnames'
import { makeStyles } from '@material-ui/core'
import { teal, indigo, red } from '@material-ui/core/colors'

const useStyles = makeStyles((theme) => ({
  root: {
    display: 'inline-flex',
    boxSizing: 'border-box',
    padding: '0.35em 0.8em 0.4em',
    fontWeight: theme.typography.fontWeightRegular,
    fontSize: theme.typography.caption.fontSize,
    lineHeight: 1,
    color: theme.palette.text.primary,
    textAlign: 'center',
    whiteSpace: 'nowrap',
    verticalAlign: 'middle',
    borderRadius: '2em',
    textTransform: 'lowercase',
    background: '#E7E1EC',
    // p.border ? `border: 1px solid ${getPriority(p)?.border ?? p.theme.gray1};` : '';
  },
  small: {
    padding: '0.1em 0.4em 0.2em',
    borderRadius: '0.25em',
    fontWeight: theme.typography.fontWeightMedium,
  },
  inline: {
    marginLeft: '0.5em',
  },
  inlineSmall: {
    marginLeft: '0.25em',
  },
  icon: {
    marginRight: theme.spacing(0.5),
  },
  alphaPriority: {
    color: theme.palette.common.white,
    background: 'linear-gradient(130deg, rgb(255, 120, 94), rgb(211, 69, 43))',
    // background: `linear-gradient(90deg, ${colors.orangeLight}, ${colors.orangeDark})`,
  },
  betaPriority: {
    color: theme.palette.common.white,
    background: 'linear-gradient(130deg, #d45796, #1390da)',
    // background: `linear-gradient(90deg, ${colors.pink}, ${colors.purple})`,
  },
  newPriority: {
    color: theme.palette.common.white,
    background: 'linear-gradient(130deg, #24ad6b, #009bd6)',
    // background: `linear-gradient(90deg, ${colors.green}, ${colors.greenDark})`,
  },
  mutedPriority: {
    color: theme.palette.common.white,
    background: '#BDB4C7',
  },
  infoPriority: {
    color: theme.palette.common.white,
    background: indigo[400],
  },
  warningPriority: {
    color: theme.palette.common.white,
    background: '#ecbb08',
  },
  successPriority: {
    color: theme.palette.common.white,
    background: teal[400],
  },
  errorPriority: {
    color: theme.palette.common.white,
    background: red[400],
  },
}))

interface TagProps extends PropsWithChildren {
  className?: string
  priority: 'alpha' | 'beta' | 'new' | 'muted' | 'info' | 'warning' | 'success' | 'error'
  size?: 'small' | 'large'
  icon?: React.ComponentType<{ className: string; size: number }>
  inline?: boolean
}

const Tag: FC<TagProps> = React.forwardRef<HTMLDivElement, TagProps>(function Tag(
  { className, children, icon: Icon, inline, priority, size, ...props },
  ref,
) {
  const classes = useStyles()
  return (
    <div
      ref={ref}
      className={cn(
        classes.root,
        {
          [classes.small]: size === 'small',
          [classes.inline]: inline,
          [classes.inlineSmall]: inline && size === 'small',
          [classes.alphaPriority]: priority === 'alpha',
          [classes.betaPriority]: priority === 'beta',
          [classes.newPriority]: priority === 'new',
          [classes.mutedPriority]: priority === 'muted',
          [classes.infoPriority]: priority === 'info',
          [classes.warningPriority]: priority === 'warning',
          [classes.successPriority]: priority === 'success',
          [classes.errorPriority]: priority === 'error',
        },
        className,
      )}
      {...props}
    >
      {Icon && <Icon className={classes.icon} size={12} />}
      {children}
    </div>
  )
})

Tag.propTypes = {
  className: PropTypes.string,
  // priority: PropTypes.oneOf([
  //   'alpha',
  //   'beta',
  //   'new',
  //   'muted',
  //   'info',
  //   'warning',
  //   'success',
  //   'error',
  // ]),
  size: PropTypes.oneOf(['small', 'large']),
  // icon: PropTypes.element,
  inline: PropTypes.bool,
}

export default Tag
