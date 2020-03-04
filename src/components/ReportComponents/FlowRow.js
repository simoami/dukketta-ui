import React from 'react'
import PropTypes from 'prop-types'
import { makeStyles, withTheme } from '@material-ui/core/styles'
import { fade } from '@material-ui/core/styles/colorManipulator'
import Tooltip from '@material-ui/core/Tooltip'
import Typography from '@material-ui/core/Typography'
import Divider from '@material-ui/core/Divider'
import HelpIcon from 'components/HelpIcon'
import FlowLabel from 'components/FlowLabel'
import { Link } from 'react-router-dom'
import FormattedNumeral from 'components/FormattedNumeral'
import { Consumer } from './ReportConfigContext'

const useStyles = makeStyles(theme => ({
  root: {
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
    textOverflow: 'ellipsis',
    overflow: 'hidden',
    width: '100%',
    display: 'inline-block',
    verticalAlign: 'middle',
  },
  titleColumn: {
    display: 'inline-block',
    boxSizing: 'border-box',
    paddingLeft: theme.spacing(1),
  },
  indentBase: {
    marginLeft: -theme.spacing(3 / 2),
  },
  column: {
    display: 'inline-block',
    textAlign: 'center',
    minWidth: 70,
    fontSize: theme.typography.body2.fontSize,
  },
}))

const indentSpacing = 24

const FlowRow = ({ flow, titleWidth, indent, theme, children, data }) => {
  const classes = useStyles()

  const getCells = settings => {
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
  }

  return (
    <Consumer>
      {settings => (
        <div
          className={classes.root}
          style={{
            backgroundColor: fade(
              theme.standards.colors.gray[300],
              indent * 0.3
            ),
          }}
        >
          <div className={classes.content}>
            <div className={classes.titleColumn} style={{ width: titleWidth }}>
              <div
                className={classes.indentBase}
                style={{ paddingLeft: indent * indentSpacing }}
              >
                <Link to={`/flows/${flow.id}`}>
                  <Typography variant="body2" className={classes.title}>
                    <Tooltip placement="top" title={flow.name}>
                      <FlowLabel type={flow.type} noTooltip>
                        {flow.name || '–'}
                      </FlowLabel>
                    </Tooltip>
                  </Typography>
                </Link>
                {flow.description && <HelpIcon text={flow.description} />}
              </div>
            </div>
            {getCells(settings)}
          </div>
          <Divider />
          {children}
        </div>
      )}
    </Consumer>
  )
}

FlowRow.propTypes = {
  children: PropTypes.oneOfType([
    PropTypes.arrayOf(PropTypes.node),
    PropTypes.node,
  ]),
  flow: PropTypes.object.isRequired,
  titleWidth: PropTypes.number,
  indent: PropTypes.number,
  data: PropTypes.arrayOf(PropTypes.number),
}

FlowRow.defaultProps = {
  indent: 0,
  titleWidth: 200,
  data: [],
}

export default withTheme(FlowRow)
