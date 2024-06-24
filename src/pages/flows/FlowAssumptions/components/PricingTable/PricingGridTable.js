import React, { useCallback } from 'react'
import cn from 'classnames'
import { HotTable } from '@handsontable/react'
import 'handsontable/dist/handsontable.full.css'
import PropTypes from 'prop-types'
import { fade, makeStyles } from '@material-ui/core'

const useStyles = makeStyles((theme) => ({
  root: {
    '& th, & td, & textarea': {
      lineHeight: '39px',
      verticalAlign: 'middle',
    },
    '& textarea.handsontableInput': {
      boxShadow: `0 0 0 2px ${theme.palette.secondary.main} inset`,
    },
    '& textarea.handsontableInput.htRight': {
      direction: 'rtl',
    },
    '& .handsontable': {
      '& th': {
        ...theme.typography.caption,
        textTransform: 'uppercase',
        background: 'white',
      },
      '& th, & td': {
        '&:not(:last-child)': {
          // borderRightWidth: 0,
          borderRightColor: theme.palette.divider,
        },
      },
      '& td.area': {
        backgroundColor: fade(theme.palette.secondary.main, 0.01),
      },
      '& .wtBorder.current, & .wtBorder.area': {
        backgroundColor: `${theme.palette.secondary.main}!important`,
      },
      '& td.area:before': {
        backgroundColor: `${theme.palette.secondary.main}`,
      },
    },
  },
}))

const PricingGridTable = ({ data, columnHeaders, rowHeaders, ...rest }) => {
  const classes = useStyles()
  const handleChange = (changes) => {
    if (changes) {
      changes.forEach(([row, prop, oldValue, newValue]) => {
        console.log('Change', row, prop, oldValue, newValue)
      })
    }
  }

  const afterBeginEditing = useCallback(function (row, column) {
    const cell = this.getCell(row, column)
    const editor = this.getActiveEditor().TEXTAREA
    editor.className = `handsontableInput ${cell.className}`
  }, [])

  return (
    <HotTable
      data={data}
      colHeaders={columnHeaders}
      rowHeaders={rowHeaders}
      startCols={12}
      rowHeaderWidth={100}
      // colWidths={'auto'}
      rowHeights={40}
      disableVisualSelection="header"
      className={cn(classes.root, 'htMiddle')}
      afterGetRowHeader={(row, td) => {
        td.className = 'htCenter htMiddle'
      }}
      afterChange={handleChange}
      columns={[
        {
          // data: 'm1',
          type: 'numeric',
          numericFormat: { pattern: '0,0.00' },
          classname: 'htMiddle htRight',
        },
        {
          // data: 'm2',
          type: 'numeric',
          numericFormat: { pattern: '0,0.00' },
          classname: 'htMiddle htRight',
        },
        {
          // data: 'm3',
          type: 'numeric',
          numericFormat: { pattern: '0,0.00' },
          classname: 'htMiddle htRight',
        },
        {
          // data: 'm4',
          type: 'numeric',
          numericFormat: { pattern: '0,0.00' },
          classname: 'htMiddle htRight',
        },
        {
          // data: 'm5',
          type: 'numeric',
          numericFormat: { pattern: '0,0.00' },
          classname: 'htMiddle htRight',
        },
        {
          // data: 'm6',
          type: 'numeric',
          numericFormat: { pattern: '0,0.00' },
          classname: 'htMiddle htRight',
        },
        {
          // data: 'm7',
          type: 'numeric',
          numericFormat: { pattern: '0,0.00', culture: 'en-US' },
          classname: 'htMiddle htRight',
        },
        {
          // data: 'm8',
          type: 'numeric',
          numericFormat: { pattern: '0,0.00', culture: 'en-US' },
          classname: 'htMiddle htRight',
        },
        {
          // data: 'm9',
          type: 'numeric',
          numericFormat: { pattern: '0,0.00', culture: 'en-US' },
          classname: 'htMiddle htRight',
        },
        {
          // data: 'm10',
          type: 'numeric',
          numericFormat: { pattern: '0,0.00', culture: 'en-US' },
          classname: 'htMiddle htRight',
        },
        {
          // data: 'm11',
          type: 'numeric',
          numericFormat: { pattern: '0,0.00', culture: 'en-US' },
          classname: 'htMiddle htRight',
        },
        {
          // data: 'm12',
          type: 'numeric',
          numericFormat: { pattern: '0,0.00', culture: 'en-US' },
          classname: 'htMiddle htRight',
        },
        {
          // data: 'total',
          type: 'numeric',
          numericFormat: { pattern: '0,0.00', culture: 'en-US' },
          classname: 'htMiddle htRight',
          editor: false,
          readOnly: true,
        },
      ]}
      afterBeginEditing={afterBeginEditing}
      width="100%"
      height="auto"
      licenseKey="non-commercial-and-evaluation"
      {...rest}
    />
  )
}

PricingGridTable.propTypes = {
  columns: PropTypes.arrayOf(PropTypes.object),
  data: PropTypes.arrayOf(PropTypes.object),
}

export default PricingGridTable
