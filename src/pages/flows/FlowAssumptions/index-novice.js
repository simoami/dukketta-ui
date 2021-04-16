import React, { useEffect, useRef } from 'react'
import PropTypes from 'prop-types'
import { withStyles } from '@material-ui/core/styles'
// Components
import { FormattedNumber, injectIntl } from 'react-intl'
import Button from '@material-ui/core/Button'
import Grid from '@material-ui/core/Grid'
import Typography from '@material-ui/core/Typography'
import { Trans } from 'react-i18next'
import { CircularProgress } from '@material-ui/core'
import { compose } from 'recompose'
import { useFlow } from 'core/api/flows'
import { useParams } from 'react-router'

const styles = theme => ({
  root: theme.mixins.gutters({
    paddingTop: theme.spacing(2),
    paddingBottom: theme.spacing(2),
  }),
  scrollContainer: {
    overflow: 'auto',
  },
  sectionWrapper: {
    display: 'inline-block',
    position: 'relative',
    paddingTop: theme.spacing(5),
    marginBottom: theme.spacing(2),
    '& [data-sticky-horizontal]': {
      position: 'absolute',
      top: 0,
    },
  },
  tableWrapper: {
    marginTop: theme.spacing(1),
    borderBottom: `1px solid ${theme.palette.divider}`,
    display: 'inline-flex',
  },
  cellWrapper: {
    width: 70,
    minWidth: 70,
    '&:hover': {
      backgroundColor: theme.standards.colors.gray[200],
    },
  },
  cellHeader: {
    ...theme.typography.caption,
    cursor: 'default',
    display: 'flex',
    justifyContent: 'center',
    backgroundColor: theme.standards.colors.gray[200],
    lineHeight: '1.6rem',
    fontSize: '75%',
  },
  cellValue: {
    cursor: 'default',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    height: 40,
  },
  actionBar: {
    marginTop: theme.spacing(1),
  },
})

const FlowPricing = ({ classes, updating, intl }) => {
  // const [viewType, setViewType] = useState('monthly')
  const { flowId } = useParams()
  const { data: flow } = useFlow(flowId)
  const hStickies = useRef([])
  const vStickies = useRef([])

  const getCell = ({ header, value }) => {
    return (
      <div key={header} className={classes.cellWrapper}>
        <div className={classes.cellHeader}>{header}</div>
        <div className={classes.cellValue}>{value ? <FormattedNumber format="decimal" value={value} /> : '-'}</div>
      </div>
    )
  }

  useEffect(() => {
    hStickies.current = document.querySelectorAll('[data-sticky-horizontal]')
    vStickies.current = document.querySelectorAll('[data-sticky-vertical]')
  }, [])

  const onScroll = (e) => {
    if (hStickies.current) {
      hStickies.current.forEach((el) => { el.style.left = `${e.target.scrollLeft}px` })
    }
    if (vStickies.current) {
      vStickies.current.forEach((el) => { el.style.top = `${e.target.scrollLeft}px` })
    }
  }

  const recognitionValues = flow?.pricing.recognition
  const cashValues = flow?.pricing.cash
  const invoiceValues = flow?.pricing.invoice
  return (
    <div className={classes.root}>
      <Grid container spacing={3}>
        <Grid item xs={12} onScroll={onScroll} className={classes.scrollContainer}>
          <section className={classes.sectionWrapper}>
            <div data-sticky-horizontal>
              <Typography variant="subtitle1">Recognition</Typography>
              <Typography variant="caption">Some description</Typography>
            </div>
            <div className={classes.tableWrapper}>
              {recognitionValues.map((value, i) => getCell({ header: `M${i + 1}`, value }))}
            </div>
          </section>

          <section className={classes.sectionWrapper}>
            <div data-sticky-horizontal>
              <Typography variant="subtitle1">Cash</Typography>
              <Typography variant="caption">
                Identifies how the work gets paid according to the timeline below
              </Typography>
            </div>
            <div className={classes.tableWrapper}>
              {cashValues.map((value, i) => getCell({ header: `M${i + 1}`, value }))}
            </div>
          </section>

          <section className={classes.sectionWrapper}>
            <div data-sticky-horizontal>
              <Typography variant="subtitle1">Invoice</Typography>
              <Typography variant="caption">some description</Typography>
            </div>
            <div className={classes.tableWrapper}>
              {invoiceValues.map((value, i) => getCell({ header: `M${i + 1}`, value }))}
            </div>
          </section>
        </Grid>

        <Grid item xs={12} className={classes.actionBar}>
          <Button color="primary" className={classes.button} disabled={!flow.isDirty}>
            <Trans i18nKey="common.actions.reset" />
          </Button>
          <Button
            variant="contained"
            color="primary"
            className={classes.button}
            disabled={!flow.isDirty}
          >
            {!updating ? (
              <Trans i18nKey="common.actions.save" />
            ) : (
              <CircularProgress size={24} className={classes.buttonProgress} />
            )}
          </Button>
        </Grid>
      </Grid>
    </div>
  )
}

FlowPricing.propTypes = {
  classes: PropTypes.object.isRequired,
}

export default compose(
  withStyles(styles),
  injectIntl
)(FlowPricing)
