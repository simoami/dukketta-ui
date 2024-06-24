import React, { useState, useCallback } from 'react'
import PropTypes from 'prop-types'
import { makeStyles, withTheme } from '@material-ui/core/styles'
import classNames from 'classnames'
import Collapse from '@material-ui/core/Collapse'
import ExpandMore from '@material-ui/icons/ExpandMore'
import IconButton from '@material-ui/core/IconButton'
import { lighten } from '@material-ui/core/styles/colorManipulator'
import HelpIcon from '@/components/HelpIcon'
import FormattedNumeral from '@/components/FormattedNumeral'
import { useReportConfig } from '@/core/contexts'
import Cell from './Cell'
import Row from './Row'

const useStyles = makeStyles((theme) => ({
  expandButton: {
    padding: theme.spacing(0.5),
    marginLeft: theme.spacing(0.5),
    marginRight: theme.spacing(0.5),
  },
  icon: {
    transition: '.15s transform ease-in-out',
    width: 16,
    height: 16,
  },
  iconCollapsed: {
    transform: 'rotate(-90deg)',
  },
}))

const indentSpacing = 24
const indentBase = 32

const DataRow = ({
  title,
  description,
  titleWidth = 250,
  indent = 0,
  theme,
  data = [],
  hasLineItems,
  type,
  children,
}) => {
  const classes = useStyles()
  const [expanded, setExpanded] = useState(false)
  const { config, columnWidth } = useReportConfig()

  const bg = lighten(theme.standards.colors.gray[300], 1 - indent * 0.2)
  const isLeaf = !children || children.length === 0

  const getCells = useCallback(() => {
    return data.map((value, index) => (
      <Cell
        key={`data-cell-${index}`}
        variant="numeric"
        align="center"
        width={columnWidth}
        style={{ backgroundColor: bg }}
      >
        <FormattedNumeral value={value} config={config} />
      </Cell>
    ))
  }, [bg, columnWidth, config, data])

  const onExpandToggle = () => setExpanded(!expanded)

  if ((config.hideEmptyRows || type !== 'project') && !hasLineItems) return null

  return (
    <>
      <Row bottomDivider interactive style={{ backgroundColor: bg }}>
        <Cell
          variant="title"
          width={titleWidth}
          style={{
            paddingLeft: indent * indentSpacing + (isLeaf ? indentBase : 0),
            backgroundColor: bg,
          }}
        >
          {!isLeaf && (
            <IconButton className={classes.expandButton} onClick={onExpandToggle}>
              <ExpandMore
                className={classNames(classes.icon, {
                  [classes.iconCollapsed]: !expanded,
                })}
              />
            </IconButton>
          )}
          <span>{title}</span>
          {description && <HelpIcon text={description} />}
        </Cell>
        {getCells()}
      </Row>
      <Collapse in={expanded} timeout="auto" unmountOnExit>
        {children}
      </Collapse>
    </>
  )
}

DataRow.propTypes = {
  children: PropTypes.oneOfType([PropTypes.arrayOf(PropTypes.node), PropTypes.node]),
  title: PropTypes.string.isRequired,
  titleWidth: PropTypes.number,
  description: PropTypes.string,
  indent: PropTypes.number,
  data: PropTypes.arrayOf(PropTypes.number),
  hasLineItems: PropTypes.bool,
  type: PropTypes.oneOf(['project', 'flow']),
}

export default withTheme(DataRow)
