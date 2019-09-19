import React, { useState } from 'react'
import PropTypes from 'prop-types'
import { makeStyles, withTheme } from '@material-ui/styles'
import classNames from 'classnames'
import Collapse from '@material-ui/core/Collapse'
import ExpandMore from '@material-ui/icons/ExpandMore'
import IconButton from '@material-ui/core/IconButton'
import { fade } from '@material-ui/core/styles/colorManipulator'

import Typography from '@material-ui/core/Typography'
import Divider from '@material-ui/core/Divider'
import HelpIcon from 'components/HelpIcon'
import { Consumer } from './ReportConfigContext'
import FormattedNumeral from 'components/FormattedNumeral'

const useStyles = makeStyles(theme => ({
  root: {
    display: 'table'
  },
  content: {
    paddingTop: theme.spacing(1 / 2),
    paddingBottom: theme.spacing(1 / 2),
    paddingLeft: theme.spacing(1),
    paddingRight: theme.spacing(1),
    whiteSpace: 'nowrap'
  },
  title: {
    textOverflow: 'ellipsis',
    overflow: 'hidden',
    width: 'calc(100% - 16px)',
    display: 'inline-block',
    verticalAlign: 'middle'
  },
  titleColumn: {
    display: 'inline-block',
    boxSizing: 'border-box',
    paddingLeft: theme.spacing(1)
  },
  column: {
    display: 'inline-block',
    textAlign: 'center',
    minWidth: 70
  },
  indentBase: {
    marginLeft: theme.spacing(2)
  },
  expandButton: {
    padding: theme.spacing(1 / 2),
    marginLeft: -theme.spacing(3.5),
    marginRight: theme.spacing(0.5)
  },
  icon: {
    transition: '.15s transform ease-in-out',
    width: 16,
    height: 16
  },
  iconCollapsed: {
    transform: 'rotate(-90deg)'
  }
}))

const indentSpacing = 24

const DataRow = ({
  title,
  description,
  titleWidth,
  indent,
  theme,
  data,
  children
}) => {
  const classes = useStyles()
  const [expanded, setExpanded] = useState(false)

  const getCells = settings => {
    console.log('settings.config in DataRow:', settings.config)

    return data.map((value, index) => (
      <div
        key={`data-cell-${index}`}
        className={classes.column}
        style={{
          width: settings.columnWidth
        }}
      >
        <FormattedNumeral
          value={value}
          format={settings.config.displayNumbersIn}
        />
      </div>
    ))
  }

  const onExpandToggle = () => setExpanded(!expanded)

  const isLeaf = !children || children.length === 0

  return (
    <Consumer>
      {settings => (
        <div
          className={classes.root}
          style={{
            backgroundColor: fade(
              theme.standards.colors.gray[300],
              indent * 0.2,
            )
          }}
        >
          <div className={classes.content}>
            <div className={classes.titleColumn} style={{ width: titleWidth }}>
              <div
                className={classes.indentBase}
                style={{ paddingLeft: indent * indentSpacing }}
              >
                {!isLeaf && (
                  <IconButton
                    className={classes.expandButton}
                    onClick={onExpandToggle}
                  >
                    <ExpandMore
                      className={classNames(classes.icon, {
                        [classes.iconCollapsed]: !expanded
                      })}
                    />
                  </IconButton>
                )}
                <Typography variant="body2" className={classes.title}>
                  {title}
                </Typography>
                {description && <HelpIcon text={description} />}
              </div>
            </div>
            {getCells(settings)}
          </div>
          <Divider />
          <Collapse in={expanded} timeout="auto" unmountOnExit>
            {children}
          </Collapse>
        </div>
      )}
    </Consumer>
  )
}

DataRow.propTypes = {
  children: PropTypes.oneOfType([
    PropTypes.arrayOf(PropTypes.node),
    PropTypes.node
  ]),
  title: PropTypes.string.isRequired,
  titleWidth: PropTypes.number,
  description: PropTypes.string,
  indent: PropTypes.number,
  data: PropTypes.arrayOf(PropTypes.number)
}

DataRow.defaultProps = {
  indent: 0,
  titleWidth: 200,
  data: []
}

export default withTheme(DataRow)
