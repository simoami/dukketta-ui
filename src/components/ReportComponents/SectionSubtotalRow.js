import React, { useCallback } from 'react'
import PropTypes from 'prop-types'
import { makeStyles } from '@material-ui/core/styles'
import cn from 'classnames'
import Typography from '@material-ui/core/Typography'
import Divider from '@material-ui/core/Divider'
import HelpIcon from 'components/HelpIcon'
import FormattedNumeral from 'components/FormattedNumeral'
import { useReportConfig } from './ReportConfigContext'

const useStyles = makeStyles(theme => ({
  root: {
    backgroundColor: theme.standards.colors.gray[50],
    display: 'table',
  },
  content: {
    paddingTop: theme.spacing(1 / 2),
    paddingBottom: theme.spacing(1 / 2),
    paddingLeft: theme.spacing(1),
    paddingRight: theme.spacing(1),
    whiteSpace: 'nowrap',
  },
  title: {
    fontWeight: theme.typography.fontWeightRegular,
    textOverflow: 'ellipsis',
    overflow: 'hidden',
    width: '100%',
    display: 'inline-block',
    verticalAlign: 'middle',
  },
  titleColumn: {
    display: 'inline-block',
    boxSizing: 'border-box',
    paddingLeft: theme.spacing(3),
  },
  column: {
    display: 'inline-block',
    textAlign: 'center',
    fontWeight: theme.typography.fontWeightRegular,
    fontSize: theme.typography.body2.fontSize,
    minWidth: 70,
  },
  alignRight: {
    textAlign: 'right',
  },
  primary: {},
  standalone: {
    // background: 'transparent',
    '& $line': {
      // backgroundColor: theme.standards.colors.gray[400]
    },
  },
  line: {},
}))

const SectionSubtotalRow = ({
  title,
  description,
  titleWidth,
  align,
  variant,
  data,
}) => {
  const classes = useStyles()
  const config = useReportConfig()

  const getCells = useCallback((settings) => {
    return data.map((value, index) => (
      <div
        key={`data-cell-${index}`}
        className={classes.column}
        style={{
          width: settings.columnWidth,
        }}
      >
        <FormattedNumeral value={value} config={settings.config} />
      </div>
    ))
  }, [classes, data])

  return (
    <div
      className={cn(classes.root, {
        [classes.primary]: variant === 'primary',
        [classes.standalone]: variant === 'standalone',
      })}
    >
      {variant === 'standalone' && <Divider className={classes.line} />}
      <div className={classes.content}>
        <div
          className={cn(classes.titleColumn, {
            [classes.alignRight]: align === 'right',
          })}
          style={{ width: titleWidth }}
        >
          <Typography variant="body2" className={classes.title}>
            {title}
          </Typography>
          {description && <HelpIcon text={description} />}
        </div>
        {getCells(config)}
      </div>
      <Divider className={classes.line} />
    </div>
  )
}

SectionSubtotalRow.propTypes = {
  // children: PropTypes.oneOfType([
  //   PropTypes.arrayOf(PropTypes.node),
  //   PropTypes.node,
  // ]),
  title: PropTypes.string.isRequired,
  titleWidth: PropTypes.number,
  description: PropTypes.string,
  align: PropTypes.oneOf(['left', 'right']),
  variant: PropTypes.oneOf(['primary', 'standalone']),
  data: PropTypes.arrayOf(PropTypes.number),
}

SectionSubtotalRow.defaultProps = {
  titleWidth: 200,
  align: 'right',
  variant: 'primary',
  data: [],
}

export default SectionSubtotalRow
