import React, { useCallback } from 'react'
import PropTypes from 'prop-types'
import { makeStyles } from '@material-ui/core/styles'
import cn from 'classnames'
import Divider from '@material-ui/core/Divider'
import HelpIcon from '@/components/HelpIcon'
import FormattedNumeral from '@/components/FormattedNumeral'
import { useReportConfig } from '@/core/contexts'
import Cell from './Cell'
import Row from './Row'

const useStyles = makeStyles((theme) => ({
  row: {
    backgroundColor: theme.standards.colors.gray[50],
  },
  column: {
    backgroundColor: theme.standards.colors.gray[50],
  },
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
  titleWidth = 250,
  align,
  variant,
  data = [],
}) => {
  const classes = useStyles()
  const config = useReportConfig()

  const getCells = useCallback(
    (settings) => {
      return data.map((value, index) => (
        <Cell
          key={`data-cell-${index}`}
          variant="numeric"
          align="center"
          className={classes.column}
          width={config.columnWidth}
        >
          <FormattedNumeral value={value} config={settings.config} />
        </Cell>
      ))
    },
    [classes, data, config],
  )

  return (
    <div
      className={cn(classes.root, {
        [classes.primary]: variant === 'primary',
        [classes.standalone]: variant === 'standalone',
      })}
    >
      {variant === 'standalone' && <Divider className={classes.line} />}
      <Row className={classes.row} interactive>
        <Cell variant="title" align={align} className={classes.column} width={titleWidth}>
          <span>{title}</span>
          {description && <HelpIcon text={description} />}
        </Cell>
        {getCells(config)}
      </Row>
      <Divider className={classes.line} />
    </div>
  )
}

SectionSubtotalRow.propTypes = {
  title: PropTypes.string.isRequired,
  titleWidth: PropTypes.number,
  description: PropTypes.string,
  align: PropTypes.oneOf(['left', 'right']),
  variant: PropTypes.oneOf(['primary', 'standalone']),
  data: PropTypes.arrayOf(PropTypes.number),
}

export default SectionSubtotalRow
