import React from 'react'
import PropTypes from 'prop-types'
import { inject, Observer } from 'mobx-react'
import { withStyles } from '@material-ui/core/styles'
import Grid from '@material-ui/core/Grid'
import ListItem from '@material-ui/core/ListItem'
import ListItemAvatar from '@material-ui/core/ListItemAvatar'
import Avatar from '@material-ui/core/Avatar'
import ShowChartIcon from '@material-ui/icons/ShowChart'
import ListItemText from '@material-ui/core/ListItemText'
import Typography from '@material-ui/core/Typography'
import { fade } from '@material-ui/core/styles/colorManipulator'
// import TrendingUpIcon from '@material-ui/icons/TrendingUp';
// import Counter from '@/components/Counter';
// import Currency from '@/components/Currency';
import green from '@material-ui/core/colors/green'
import compose from '@shopify/react-compose'

const styles = (theme) => ({
  avatar: {
    backgroundColor: green[400],
    width: 40,
    height: 40,
  },
  listItem: {
    padding: '0 0 4px 4px',
  },
  summaryHeader: {
    marginBottom: theme.spacing(2),
  },
  title: {
    lineHeight: 1.2,
  },
  metricsBlock: {
    display: 'flex',
    justifyContent: 'flex-end',
  },
  metricWidget: {
    display: 'flex',
    alignItems: 'center',
    marginLeft: theme.spacing(2),
    minWidth: 135,
    padding: '10px 16px',
    borderRadius: 4,
    boxShadow: '0 0px 2px rgba(0,0,0,0.1)',
    backgroundColor: theme.palette.common.white,
    '&:first-child': {
      marginLeft: 0,
    },
    [theme.breakpoints.down('xs')]: {
      width: '50%',
    },
  },
  metricWidgetLabel: {
    textTransform: 'uppercase',
    fontSize: theme.typography.pxToRem(10),
    fontWeight: 500,
  },
  metricWidgetValue: {
    lineHeight: 1.5,
  },
  widgetIcon: {
    color: fade(theme.palette.text.secondary, 0.2),
    marginLeft: -theme.spacing(1),
    marginRight: theme.spacing(1),
    width: 32,
    height: 32,
  },
})

const ReportOverviewHeader = ({ classes, project }) => {
  return (
    <Observer>
      {() => (
        <Grid container spacing={3} className={classes.summaryHeader}>
          <Grid item xs={12} sm={5}>
            <ListItem component="div" dense disableGutters>
              <ListItemAvatar>
                <Avatar aria-label="Entity" className={classes.avatar}>
                  <ShowChartIcon />
                </Avatar>
              </ListItemAvatar>
              <ListItemText
                className={classes.listItem}
                disableTypography
                primary={
                  <>
                    <Typography variant="caption">Project</Typography>
                    <Typography variant="h6" className={classes.title}>
                      {project && project.name}
                    </Typography>
                  </>
                }
              />
            </ListItem>
          </Grid>
          {/* <Grid item xs={12} sm={7} className={classes.metricsBlock}>
          <div className={classes.metricWidget}>
            <TrendingUpIcon className={classes.widgetIcon} />
            <div>
              <Typography
                variant="caption"
                className={classes.metricWidgetLabel}
              >
                Projected Value
              </Typography>
              <Typography variant="h5" className={classes.metricWidgetValue}>
                <Counter end={4902} duration={1.5}>
                  {({ value }) => (
                    <Currency
                      currency={currency}
                      noDecimals={true}
                      value={value}
                      noDecimals
                    />
                  )}
                </Counter>
              </Typography>
            </div>
          </div>
          <div className={classes.metricWidget}>
            <TrendingUpIcon className={classes.widgetIcon} />
            <div>
              <Typography
                variant="caption"
                className={classes.metricWidgetLabel}
              >
                Net Income
              </Typography>
              <Typography variant="h5" className={classes.metricWidgetValue}>
                <Counter end={1234} duration={1.5}>
                  {({ value }) => (
                    <Currency
                      currency={currency}
                      noDecimals={true}
                      value={value}
                      noDecimals
                    />
                  )}
                </Counter>
              </Typography>
            </div>
          </div>
        </Grid> */}
        </Grid>
      )}
    </Observer>
  )
}

ReportOverviewHeader.propTypes = {
  classes: PropTypes.object.isRequired,
  project: PropTypes.object,
}

const mapStateToProps = (stores) => ({
  project: stores.projectStore.item,
})

export default compose(withStyles(styles), inject(mapStateToProps))(ReportOverviewHeader)
