import React from 'react'
import PropTypes from 'prop-types'
import { makeStyles, withTheme } from '@material-ui/core/styles'
import { lighten } from '@material-ui/core/styles/colorManipulator'
import Tooltip from '@material-ui/core/Tooltip'
import HelpIcon from 'components/HelpIcon'
import FlowLabel from 'components/FlowLabel'
import { Link } from 'react-router-dom'
import FormattedNumeral from 'components/FormattedNumeral'
import { Consumer, useReportConfig } from './ReportConfigContext'
import Cell from './Cell'
import Row from './Row'

const useStyles = makeStyles(theme => ({
  title: {
    color: theme.palette.text.primary,
  },
}))

const indentSpacing = 24
const indentBase = 4

const FlowRow = ({ flow, titleWidth = 250, indent = 0, theme, children, data = [] }) => {
  const classes = useStyles()
  const config = useReportConfig()

  const bg = lighten(
    theme.standards.colors.gray[300],
    1 - indent * 0.3
  )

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

  return (
    <Consumer>
      {settings => (
        <>
          <Row bottomDivider interactive style={{ backgroundColor: bg }}>
            <Cell variant="title" width={titleWidth} style={{ paddingLeft: indent * indentSpacing + indentBase, backgroundColor: bg }}>
              <Link to={`/flows/${flow.id}`}>
                <Tooltip placement="top" title={flow.name}>
                  <FlowLabel type={flow.type} noTooltip>
                    <span className={classes.title}>
                      {flow.name || '–'}
                    </span>
                  </FlowLabel>
                </Tooltip>
              </Link>
              {flow.description && <HelpIcon text={flow.description} />}
            </Cell>
            {getCells(settings)}
          </Row>
          {children}
        </>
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

export default withTheme(FlowRow)
