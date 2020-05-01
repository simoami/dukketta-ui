import React from 'react'
import PropTypes from 'prop-types'
import { withStyles } from '@material-ui/core/styles'
import cn from 'classnames'
import HelpIcon from 'components/HelpIcon'
import ExpandMore from '@material-ui/icons/ExpandMore'
import IconButton from '@material-ui/core/IconButton'
import FormattedNumeral from 'components/FormattedNumeral'
import { useToggle } from 'react-use'
import { Consumer, useReportConfig } from './ReportConfigContext'
import Cell from './Cell'
import Row from './Row'

const styles = theme => ({
  margin: {
    paddingTop: theme.spacing(2),
  },
  column: {
    padding: theme.spacing(1, 2),
  },
  primary: {
    backgroundColor: theme.standards.colors.gray[200],
  },
  title: {
    textTransform: 'uppercase',
    fontWeight: theme.typography.fontWeightRegular,
  },
  secondary: {},
  indentBase: {
    marginLeft: theme.spacing(2),
  },
  expandButton: {
    padding: theme.spacing(1 / 2),
    marginLeft: -theme.spacing(3.5),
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
})

const SectionRow = ({
  classes,
  data = [],
  children,
  title,
  description,
  titleWidth = 250,
  margin,
  variant = 'primary',
  collapsible,
}) => {
  const [expanded, toggleExpanded] = useToggle(false)
  const config = useReportConfig()

  const getCells = (settings) => {
    return data.map((value, index) => (
      <Cell
        key={`data-cell-${index}`}
        variant="numeric"
        align="center"
        className={cn(classes.column, {
          [classes.primary]: variant === 'primary',
          [classes.secondary]: variant === 'secondary',
        })}
        width={config.columnWidth}
      >
        <div className={cn({ [classes.margin]: margin })}>
          <FormattedNumeral value={value} config={settings.config} />
        </div>
      </Cell>
    ))
  }

  const isLeaf = !children || children.length === 0

  return (
    <Consumer>
      {config => (
        <div>
          <Row
            className={cn({
              [classes.primary]: variant === 'primary',
              [classes.secondary]: variant === 'secondary',
            })}
            topDivider={variant === 'primary'}
            bottomDivider
          >
            <Cell
              variant="title"
              className={cn(classes.title, classes.column, {
                [classes.indentBase]: collapsible && !isLeaf,
                [classes.primary]: variant === 'primary',
                [classes.secondary]: variant === 'secondary',
              })}
              width={titleWidth}
            >
              <div className={cn({ [classes.margin]: margin })}>
                {collapsible && !isLeaf && (
                  <IconButton
                    className={classes.expandButton}
                    onClick={toggleExpanded}
                  >
                    <ExpandMore
                      className={cn(classes.icon, {
                        [classes.iconCollapsed]: !expanded,
                      })}
                    />
                  </IconButton>
                )}
                <span>{title}</span>
                {description && <HelpIcon text={description} />}
              </div>
            </Cell>
            {getCells(config)}
          </Row>
          {children}
        </div>
      )}
    </Consumer>
  )
}

SectionRow.propTypes = {
  classes: PropTypes.object.isRequired,
  children: PropTypes.oneOfType([
    PropTypes.arrayOf(PropTypes.node),
    PropTypes.node,
  ]),
  title: PropTypes.string.isRequired,
  titleWidth: PropTypes.number,
  description: PropTypes.string,
  data: PropTypes.arrayOf(PropTypes.number),
  margin: PropTypes.bool,
  variant: PropTypes.oneOf(['primary', 'secondary']),
  collapsible: PropTypes.bool,
  // collapsed: PropTypes.bool,
}

export default withStyles(styles)(SectionRow)
