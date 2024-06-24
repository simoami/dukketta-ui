import React from 'react'
import PropTypes from 'prop-types'
import { inject, Observer } from 'mobx-react'
import { withStyles } from '@material-ui/core/styles'
import classnames from 'classnames'
import update from 'immutability-helper'
import { sumList, getZeroArray } from '@/core/helpers/common'
// Components
import { FormattedNumber } from 'react-intl'
import Typography from '@material-ui/core/Typography'
import MoreVertIcon from '@material-ui/icons/MoreVert'
import Menu from '@material-ui/core/Menu/Menu'
import Fade from '@material-ui/core/Fade/Fade'
import MenuItem from '@material-ui/core/MenuItem/MenuItem'
import Divider from '@material-ui/core/Divider/Divider'
import Tooltip from '@material-ui/core/Tooltip/Tooltip'
import ArrowIcon from '@material-ui/icons/PlayArrow'
// import CheckCircleIcon        from '@material-ui/icons/CheckCircle';
// import WarningIcon            from '@material-ui/icons/Warning';
import { red } from '@material-ui/core/colors'
import HelpIcon from '@/components/HelpIcon'
import Table, { TableColumn } from '@/components/Table'
import { Trans } from 'react-i18next'
import compose from '@shopify/react-compose'
import AutofillPricingDialog from '../AutofillPricingDialog'

const styles = (theme) => ({
  totalCell: {
    paddingRight: theme.spacing(5 / 2),
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'flex-end',
  },
  totalIcon: {
    position: 'absolute',
    right: 0,
    width: 16,
    height: 16,
  },
  checkIcon: {
    color: theme.palette.success.dark,
    background: 'white',
    marginLeft: theme.spacing(1 / 2),
    borderRadius: '50%',
  },
  warningIcon: {
    color: red[500],
    marginLeft: theme.spacing(1 / 2),
    borderRadius: '50%',
  },
  headerYear: {
    color: theme.palette.common.white,
    display: 'inline-block',
    background: theme.standards.colors.gray[500],
    padding: theme.spacing(0, 1),
    borderRadius: '2px 0 0 2px',
    lineHeight: 1.875,
  },
  headerMonth: {
    display: 'inline-block',
    background: theme.palette.common.white,
    borderColor: theme.standards.colors.gray[200],
    borderStyle: 'solid',
    borderWidth: '1px 1px 1px 0',
    padding: theme.spacing(0, 1),
    borderRadius: '0 2px 2px 0',
    lineHeight: 1.7,
  },
  tableToolbar: {
    background: theme.standards.colors.gray[200],
  },
  cellClass: {
    fontSize: '90%',
    fontWeight: theme.typography.fontWeightRegular,
    '& .table-cell-value': {
      height: '100%',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
    },
  },
  yearHeader: {
    justifyContent: 'flex-end',
  },
  yearTwisty: {
    borderRadius: 2,
    paddingLeft: theme.spacing(1),
    lineHeight: 1.875,
    textTransform: 'uppercase',
    display: 'flex',
    alignItems: 'center',
    '& svg': {
      width: 16,
      height: 16,
    },
    '&:hover, &.active': {
      background: theme.standards.colors.gray[500],
      color: theme.palette.common.white,
      '& svg': {
        fill: theme.palette.common.white,
      },
    },
  },
  cellActionIcon: {
    width: 20,
    height: 20,
  },
})

const PricingTable = ({
  classes,
  flow,
  applyLength,
  setFieldValue,
  onRowUpdated,
  adjustLength,
  getYears,
  viewStore,
}) => {
  const pricing = flow ? flow.pricing : null
  let rows = []

  const pricingKeys = {
    0: 'recognition',
    1: 'cash',
    2: 'invoice',
  }

  function getColumns() {
    const columns = []
    columns.push(
      <TableColumn
        key="name"
        headerName=" "
        width={140}
        headerClass={classes.yearHeader}
        pinned
        cellRenderer={nameCellRenderer}
        headerRenderer={yearsHeaderRenderer}
        suppressSelection
      />,
    )
    ;(pricing?.cash || []).forEach((v, index) => {
      const key = `m${index + 1}`
      const name = `M${index + 1}`
      columns.push(
        <TableColumn
          key={key}
          headerName={name}
          width={100}
          align="center"
          cellClass={classes.cellClass}
          cellRenderer={cellRenderer}
          headerRenderer={periodHeaderRenderer}
          editable
          editor="numeric"
        />,
      )
    })

    columns.push(
      <TableColumn
        key="total"
        headerName="Total"
        width={120}
        pinned="right"
        align="center"
        cellRenderer={totalRenderer}
        getRowMetaData={getRowTotal}
      />,
    )
    return columns
  }

  function getRowTotal(rowData, column, rowIdx) {
    const key = pricingKeys[rowIdx]
    const total = sumList(pricing[key])
    return { column, total, key, rowIdx }
  }

  function rowGetter(i) {
    return rows[i]
  }

  function getRowCount() {
    if (Object.keys(pricing).length === 0) {
      return 0
    }
    return Object.keys(pricingKeys).length
  }

  function generateRows() {
    const builderFn = (arr, v, index) => {
      arr[`m${index + 1}`] = v
      return arr
    }
    rows = [
      pricing?.recognition.reduce(builderFn, {
        key: 'recognition',
        name: 'Recognition',
        flow,
      }),
      pricing?.cash.reduce(builderFn, { key: 'cash', name: 'Cash', flow }),
      pricing?.invoice.reduce(builderFn, { key: 'invoice', name: 'Invoice', flow }),
    ]
    return rows
  }

  function cellRenderer(params) {
    const value =
      params.value !== 0 ? <FormattedNumber format="decimal" value={params.value} /> : '--'
    return <Typography variant="body2">{value}</Typography>
  }

  function periodHeaderRenderer(column, index) {
    const year = Math.ceil((index + 1) / 12)
    const month = (index % 12) + 1
    const monthLabel = `P${month}`
    const yearLabel = `Y${year}`
    return month === 1 ? (
      <span>
        <span className={classes.headerYear}>{yearLabel}</span>
        <span className={classes.headerMonth}>{monthLabel}</span>
      </span>
    ) : (
      <span>{monthLabel}</span>
    )
  }

  function yearsHeaderRenderer() {
    const { isFlowPricingYearsMenuShown } = viewStore
    const years = getYears(pricing)
    const description = <Trans i18nKey="flows.pricing.timespan.label" />
    return (
      <Tooltip
        classes={{ popper: classes.tooltip }}
        id="tooltip-flow-pricing-years-label"
        placement="top"
        title={description}
      >
        <div
          className={classnames({
            [classes.yearTwisty]: true,
            active: isFlowPricingYearsMenuShown,
          })}
          onClick={onShowYearsMenu}
        >
          <Trans i18nKey="flows.pricing.years.unit" values={{ count: years }} />
          <ArrowIcon viewBox="-4 -4 32 32" />
        </div>
      </Tooltip>
    )
  }

  function nameCellRenderer(params) {
    const { rowData } = params.dependentValues
    const id = `flows.pricing.${rowData.key}.${rowData.flow.type}.description`
    const key = `tooltip-flow-pricing-${rowData.key}`
    return (
      <Typography variant="body1">
        {params.value}
        <HelpIcon key={key} placement="right" text={<Trans i18nKey={id} />} />
      </Typography>
    )
  }

  function totalRenderer(params) {
    const { total } = params.dependentValues
    const value = total ? <FormattedNumber format="decimal" value={total} /> : '--'
    // let showWarning = false;
    // let showValid = false;
    // let message = '';
    // const diff = total - unitPrice;
    // if (Math.abs(diff) > 0.000000001) {
    //   showWarning = true;
    //   message = `Total should sum up to the Cash total of ${unitPrice}`;
    // } else if (key !== 'cash' && unitPrice > 0) {
    //   showValid = true;
    //   message = 'Total matches the Cash row';
    // }
    // const id = `flow-pricing-total-${key}`;
    return (
      <div className={classes.totalCell}>
        <Typography variant="body2">{value}</Typography>
        {/* { showValid && */}
        {/* <Tooltip id={id} title={message} placement="top-end"><CheckCircleIcon className={classnames(classes.totalIcon,classes.checkIcon)}/></Tooltip> */}
        {/* } */}
        {/* { showWarning && */}
        {/* <Tooltip id={id} title={message} placement="top-end"><WarningIcon className={classnames(classes.totalIcon,classes.warningIcon)}/></Tooltip> */}
        {/* } */}
      </div>
    )
  }

  function isValidNumber(value) {
    return !isNaN(value) && value !== Infinity
  }

  function getCellActions(column, rowData, rowIdx) {
    if (column.key === 'name') {
      return [
        {
          icon: <MoreVertIcon className={classes.cellActionIcon} />,
          callback: onShowPricingMenu(rowIdx),
        },
      ]
    }
  }

  function onShowPricingMenu(rowIdx) {
    return (event) => {
      const key = pricingKeys[rowIdx]
      viewStore.setSelected({ key, rowIdx })
      viewStore.toggleFlowPricingContextMenu(event.currentTarget)
    }
  }

  function onShowYearsMenu(event) {
    viewStore.toggleFlowPricingYearsMenu(event.currentTarget)
  }

  function onShowAutofill() {
    viewStore.toggleAutofillPricingDialog()
  }

  function onSelectYear(years) {
    return () => {
      viewStore.toggleFlowPricingYearsMenu()
      setFieldValue('pricing', applyLength(pricing, years))
    }
  }

  function onPricingUpdated({ rowIdx, cellKey, updated }) {
    const dataIndex = cellKey.substr(1) - 1
    const key = pricingKeys[rowIdx] // map row index to pricing key (cash, recognition, invoice
    const oldValue = parseFloat(flow.pricing[key][dataIndex]) || 0
    let value = parseFloat(updated) || 0 // "or zero" prevents NaN from spreading to viewModel and breaking totals
    // round the value to 2 decimal digits
    value = Math.round(value * 100) / 100

    if (isValidNumber(value) && value !== oldValue) {
      const pricing = update(flow.pricing, {
        [key]: {
          [dataIndex]: { $set: value },
        },
      })
      setFieldValue('pricing', pricing)
      onRowUpdated && onRowUpdated({ pricing }, key, dataIndex)
    }
  }

  function onApplyPricingSchedule(schedule) {
    const key = viewStore.selected.key
    const pricing = update(flow.pricing, {
      [key]: { $set: schedule },
    })

    setFieldValue('pricing', adjustLength(pricing))
    onRowUpdated && onRowUpdated({ pricing }, key, 0)
  }

  function onClearRowValues() {
    const key = viewStore.selected.key
    const pricing = update(flow.pricing, {
      [key]: { $set: getZeroArray(flow.pricing[key].length) },
    })
    setFieldValue('pricing', pricing)
    onRowUpdated && onRowUpdated({ pricing }, key, 0)
    viewStore.toggleFlowPricingContextMenu()
  }
  const unitPrice = pricing ? sumList(pricing.cash) : 0
  const rowCount = getRowCount()

  if (rowCount) {
    generateRows()
  }

  return (
    <Observer>
      {() => (
        <>
          <Table
            // binding to array properties
            rowGetter={rowGetter}
            rowCount={rowCount}
            rowHeight={48}
            headerHeight={26}
            enableCellSelect
            onRowUpdated={onPricingUpdated}
            getCellActions={getCellActions}
          >
            {getColumns()}
          </Table>

          <Menu
            MenuListProps={{ disablePadding: true, dense: true }}
            getContentAnchorEl={null}
            anchorOrigin={{ horizontal: 'right', vertical: -4 }}
            TransitionComponent={Fade}
            anchorEl={viewStore.flowPricingContextMenuEl}
            open={viewStore.isFlowPricingContextMenuShown}
            onClose={viewStore.toggleFlowPricingContextMenu}
          >
            <MenuItem onClick={onShowAutofill}>Auto-fill...</MenuItem>
            <Divider role="separator" aria-hidden="true" />
            <MenuItem onClick={onClearRowValues}>Clear values</MenuItem>
          </Menu>

          <Menu
            MenuListProps={{ disablePadding: true, dense: true }}
            getContentAnchorEl={null}
            anchorOrigin={{ horizontal: 'right', vertical: -4 }}
            TransitionComponent={Fade}
            anchorEl={viewStore.flowPricingYearsMenuEl}
            open={viewStore.isFlowPricingYearsMenuShown}
            onClose={viewStore.toggleFlowPricingYearsMenu}
            PaperProps={{
              style: {
                maxHeight: 48 * 5,
                width: 90,
              },
            }}
          >
            <MenuItem key={1} onClick={onSelectYear(1)}>
              <Trans i18nKey="flows.pricing.years.unit" values={{ count: 1 }} />
            </MenuItem>
            <MenuItem key={2} onClick={onSelectYear(2)}>
              <Trans i18nKey="flows.pricing.years.unit" values={{ count: 2 }} />
            </MenuItem>
            <MenuItem key={5} onClick={onSelectYear(5)}>
              <Trans i18nKey="flows.pricing.years.unit" values={{ count: 5 }} />
            </MenuItem>
            <MenuItem key={10} onClick={onSelectYear(10)}>
              <Trans i18nKey="flows.pricing.years.unit" values={{ count: 10 }} />
            </MenuItem>
            <MenuItem key={15} onClick={onSelectYear(15)}>
              <Trans i18nKey="flows.pricing.years.unit" values={{ count: 15 }} />
            </MenuItem>
            <MenuItem key={20} onClick={onSelectYear(20)}>
              <Trans i18nKey="flows.pricing.years.unit" values={{ count: 20 }} />
            </MenuItem>
            <MenuItem key={25} onClick={onSelectYear(25)}>
              <Trans i18nKey="flows.pricing.years.unit" values={{ count: 25 }} />
            </MenuItem>
            <MenuItem key={30} onClick={onSelectYear(30)}>
              <Trans i18nKey="flows.pricing.years.unit" values={{ count: 30 }} />
            </MenuItem>
          </Menu>

          <AutofillPricingDialog
            open={viewStore.isAutofillPricingDialogShown}
            totalAmount={unitPrice || 0}
            onClose={viewStore.toggleAutofillPricingDialog}
            onConfirm={onApplyPricingSchedule}
          />
        </>
      )}
    </Observer>
  )
}

PricingTable.propTypes = {
  classes: PropTypes.object.isRequired,
  flow: PropTypes.shape({
    pricing: PropTypes.shape({
      cash: PropTypes.arrayOf(PropTypes.number).isRequired,
      recognition: PropTypes.arrayOf(PropTypes.number).isRequired,
      invoice: PropTypes.arrayOf(PropTypes.number).isRequired,
    }),
  }),
  onRowUpdated: PropTypes.func,
  setFieldValue: PropTypes.func,
}

const mapStateToProps = (stores) => ({
  viewStore: stores.viewStore,
  getYears: stores.flowPricingStore.getYears,
  applyLength: stores.flowPricingStore.applyLength,
  adjustLength: stores.flowPricingStore.adjustLength,
})

export default compose(withStyles(styles), inject(mapStateToProps))(PricingTable)
