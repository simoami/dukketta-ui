import React, { useState } from 'react'
import PropTypes from 'prop-types'
import { makeStyles, withTheme } from '@material-ui/core/styles'
import classNames from 'classnames'
import Collapse from '@material-ui/core/Collapse'
import ExpandMore from '@material-ui/icons/ExpandMore'
import IconButton from '@material-ui/core/IconButton'
import { lighten } from '@material-ui/core/styles/colorManipulator'
import HelpIcon from 'components/HelpIcon'
import FormattedNumeral from 'components/FormattedNumeral'
import { Consumer, useReportConfig } from './ReportConfigContext'
import Cell from './Cell'
import Row from './Row'

const useStyles = makeStyles(theme => ({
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
  children,
}) => {
  const classes = useStyles()
  const [expanded, setExpanded] = useState(false)
  const config = useReportConfig()

  const bg = lighten(
    theme.standards.colors.gray[300],
    1 - indent * 0.2
  )
  const isLeaf = !children || children.length === 0

  const getCells = settings => {
    return data.map((value, index) => (
      <Cell
        key={`data-cell-${index}`}
        variant="numeric"
        align="center"
        width={config.columnWidth}
        style={{ backgroundColor: bg }}
      >
        <FormattedNumeral value={value} config={settings.config} />
      </Cell>
    ))
  }

  const onExpandToggle = () => setExpanded(!expanded)

  return (
    <Consumer>
      {settings => (
        <>
          <Row bottomDivider interactive style={{ backgroundColor: bg }}>
            <Cell variant="title" width={titleWidth} style={{ paddingLeft: indent * indentSpacing + (isLeaf ? indentBase : 0), backgroundColor: bg }}>
              {!isLeaf && (
                <IconButton
                  className={classes.expandButton}
                  onClick={onExpandToggle}
                >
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
            {getCells(settings)}
          </Row>
          <Collapse in={expanded} timeout="auto" unmountOnExit>
            {children}
          </Collapse>
        </>
      )}
    </Consumer>
  )
}

DataRow.propTypes = {
  children: PropTypes.oneOfType([
    PropTypes.arrayOf(PropTypes.node),
    PropTypes.node,
  ]),
  title: PropTypes.string.isRequired,
  titleWidth: PropTypes.number,
  description: PropTypes.string,
  indent: PropTypes.number,
  data: PropTypes.arrayOf(PropTypes.number),
}

export default withTheme(DataRow)
