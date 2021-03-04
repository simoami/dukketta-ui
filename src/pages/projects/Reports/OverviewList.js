import React from 'react'
import PropTypes from 'prop-types'
import { Link } from 'react-router-dom'
import { withStyles } from '@material-ui/core/styles'
import Grid from '@material-ui/core/Grid'
import Typography from '@material-ui/core/Typography'
import Card from '@material-ui/core/Card'
import CardContent from '@material-ui/core/CardContent'
import Button from '@material-ui/core/Button'
import ReportConfigurePopover from 'components/ReportComponents/ReportConfigurePopover'

const styles = theme => ({
  cardContent: {
    paddingBottom: theme.spacing(1),
    minHeight: 90,
  },
  cardActions: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'flex-end',
    paddingTop: 0,
  },
  headerText: {
    marginBottom: theme.spacing(2),
  },
})

const OverviewList = ({ classes, parentUrl }) => {
  return (
    <Card>
      <CardContent>
        <Typography variant="h6" className={classes.headerText}>
          Available Reports
        </Typography>

        <Grid container spacing={3}>
          <Grid item xs={12} sm={6} md={4}>
            <div className={classes.cardContent}>
              <Typography variant="subtitle1" component="h2" gutterBottom>Profit & Loss</Typography>
              <Typography variant="body2">
                Shows money you earned (income) and money you spent (expenses)
                so you can see how profitable you are. Also called an income
                statement.
              </Typography>
            </div>
            <div className={classes.cardActions}>
              <ReportConfigurePopover color="secondary" onRunHref={`${parentUrl}/pl`} />
              <Button
                component={Link}
                to={`${parentUrl}/pl`}
                color="secondary"
              >
                Run
              </Button>
            </div>
          </Grid>

          <Grid item xs={12} sm={6} md={4}>
            <div className={classes.cardContent}>
              <Typography variant="subtitle1" component="h2" gutterBottom>
                Statement of Cash Flows
              </Typography>
              <Typography variant="body2">
                Measures the net amount of cash that the entity receives and
                disburses.
              </Typography>
            </div>
            <div className={classes.cardActions}>
              <ReportConfigurePopover color="secondary" onRunHref={`${parentUrl}/cf`} />
              <Button
                component={Link}
                to={`${parentUrl}/cf`}
                color="secondary"
              >
                Run
              </Button>
            </div>
          </Grid>

          <Grid item xs={12} sm={6} md={4}>
            <div className={classes.cardContent}>
              <Typography variant="subtitle1" component="h2" gutterBottom>
                Balance Sheet
              </Typography>
              <Typography variant="body2">
                Lists what you own (assets), what your debts are (liabilities),
                and what you&apos;ve invested in (equity).
              </Typography>
            </div>
            <div className={classes.cardActions}>
              <ReportConfigurePopover color="secondary" onRunHref={`${parentUrl}/bs`} />
              <Button
                component={Link}
                to={`${parentUrl}/bs`}
                color="secondary"
              >
                Run
              </Button>
            </div>
          </Grid>
        </Grid>
      </CardContent>
    </Card>
  )
}

OverviewList.propTypes = {
  classes: PropTypes.object.isRequired,
  parentUrl: PropTypes.string,
}

export default withStyles(styles)(OverviewList)
