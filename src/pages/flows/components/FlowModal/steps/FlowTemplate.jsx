import React from 'react'
import PropTypes from 'prop-types'
import { inject, Observer, observer } from 'mobx-react'
import { withStyles } from '@material-ui/core/styles'
import cn from 'classnames'
import { copy } from '@/core/helpers/common'
import { fieldToTextField } from '@/core/helpers/form'
// Components
import { Field } from 'formik'
import ExpansionPanel from '@material-ui/core/ExpansionPanel'
import ExpansionPanelSummary from '@material-ui/core/ExpansionPanelSummary'
import ExpansionPanelDetails from '@material-ui/core/ExpansionPanelDetails'
import Typography from '@material-ui/core/Typography'
import Grid from '@material-ui/core/Grid'
import TextField from '@material-ui/core/TextField'
import Chip from '@material-ui/core/Chip'
import CheckCircleIcon from '@material-ui/icons/CheckCircle'
import FlowLabel from '@/components/FlowLabel'
import TreeView from '@/components/TreeView'
import InflowIcon from '@/components/SvgIcons/Inflow'
import OutflowIcon from '@/components/SvgIcons/Outflow'
import LoanIcon from '@/components/SvgIcons/Loan'
import HelpIcon from '@/components/HelpIcon'
import { Trans } from 'react-i18next'
import compose from '@shopify/react-compose'

const styles = (theme) => ({
  root: {
    flexGrow: 1,
  },
  heading: {
    fontSize: theme.typography.pxToRem(15),
    fontWeight: theme.typography.fontWeightRegular,
  },
  option: {
    border: '2px solid transparent',
  },
  selected: {
    borderColor: '#34495E',
  },
  expansionExpanded: {
    minHeight: 0,
  },
  expansionDetails: {
    display: 'block',
    paddingTop: 0,
    paddingBottom: theme.spacing(2),
  },
  checkIcon: {
    // color: theme.palette.success.dark,
    position: 'absolute',
    background: 'white',
    marginTop: -30,
    right: -10,
    borderRadius: '50%',
    width: 20,
    height: 20,
    // marginLeft: -theme.spacing(1 / 2),
    // marginRight: theme.spacing(1 / 2),
    // marginTop: -theme.spacing(1 / 4)
  },
  instructions: {
    marginTop: theme.spacing(1),
    marginBottom: theme.spacing(1),
  },
  treeView: {
    overflow: 'auto',
    paddingRight: theme.spacing(2),
    minHeight: 100,
    maxHeight: 200,
  },
  helper: {
    borderLeft: `2px solid ${theme.palette.divider}`,
    paddingLeft: theme.spacing(2),
    paddingTop: theme.spacing(1),
    paddingBottom: theme.spacing(1),
  },
  searchField: {
    marginBottom: theme.spacing(1 / 2),
    paddingRight: theme.spacing(2),
    boxSizing: 'border-box',
  },
  flowCTA: {
    paddingTop: theme.spacing(2),
    '& .cta': {
      marginRight: theme.spacing(1),
    },
  },
  inflow: {
    width: 24,
    height: 24,
    color: theme.standards.colors.natural.darkGreen,
    marginRight: theme.spacing(1 / 2),
  },
  outflow: {
    width: 24,
    height: 24,
    color: theme.standards.colors.natural.lightRed,
    marginRight: theme.spacing(1 / 2),
  },
  loan: {
    width: 24,
    height: 24,
    marginRight: theme.spacing(1 / 2),
  },
  error: {
    color: theme.palette.error.main,
  },
})

class FlowTemplate extends React.Component {
  state = {
    search: '',
    selectedPreset: null,
  }

  selectedClassName = (name) => {
    const { option, selected } = this.props.classes
    return this.props.values.template === name ? `${option} ${selected}` : option
  }

  onFilter = ({ target }) => {
    this.setState({ search: target.value })
  }

  filterTree = (keyword) => {
    return this.props.flowPresetStore.filterTree(
      (n) =>
        !!n.model.type &&
        (n.model.title.toLowerCase().includes(keyword.toLowerCase()) ||
          String(n.model.tags).toLowerCase().includes(keyword.toLowerCase())),
    )
  }

  onCustomFlowSelect = (type) => () => {
    const { values, setFieldValue, onNext } = this.props
    let customPreset
    if (type === 'inflow') {
      customPreset = {
        name: '',
        description: '',
        cashFlow: 'operating',
        profitLoss: 'direct',
        profitLossSubcategory: '',
        balanceSheet: 'equity',
        balanceSheetSubcategory: 'retained-earnings',
        type: 'inflow',
      }
    } else if (type === 'outflow') {
      customPreset = {
        name: '',
        description: '',
        cashFlow: 'operating',
        profitLoss: 'indirect',
        profitLossSubcategory: '',
        balanceSheet: 'equity',
        balanceSheetSubcategory: 'retained-earnings',
        type: 'outflow',
      }
    } else if (type === 'capitalized') {
      customPreset = {
        name: '',
        description: '',
        profitLoss: 'indirect',
        profitLossSubcategory: 'depreciation',
        cashFlow: 'investing',
        balanceSheet: 'equity',
        balanceSheetSubcategory: 'retained-earnings',
        type: 'outflow',
      }
    } else if (type === 'loan') {
      customPreset = {
        name: '',
        description: '',
        profitLoss: 'none',
        profitLossSubcategory: '',
        cashFlow: 'financing',
        balanceSheet: 'liabilities',
        balanceSheetSubcategory: 'debt',
        type: 'loan',
        loanData: {
          loanType: 'simple',
          loanAmount: 0,
          loanTerm: 12,
          interestRate: 0,
          paymentsPerYear: 12,
          compoundFrequency: 12,
          extraPayment: 0,
          finalAmount: 0,
          interestOnlyPeriod: 0,
        },
      }
    }
    setFieldValue('flow', {
      ...customPreset,
      groupId: values.flow.groupId,
      entityId: values.flow.entityId,
      projectId: values.flow.projectId,
      source: 'custom',
    })
    onNext()
  }

  onPredefinedFlowSelect = (node) => {
    const { values, setFieldValue } = this.props
    setFieldValue('selectedPreset', node.model)
    const flow = {
      ...copy(node.model, [
        'type',
        'cashFlow',
        'profitLoss',
        'balanceSheet',
        'profitLossSubcategory',
        'balanceSheetSubcategory',
      ]),
      groupId: values.flow.groupId,
      entityId: values.flow.entityId,
      projectId: values.flow.projectId,
      name: node.model.title,
      source: 'preset',
    }
    setFieldValue('flow', flow)
  }

  onTemplateChange = (panel) => (event, expanded) => {
    if (!expanded) {
      return
    }
    this.props.setFieldValue('template', expanded ? panel : null)
    this.props.setFieldValue('selectedPreset', null)
    this.props.setFieldValue('flow.type', null)
  }

  getPredefinedFlowIcon = (node, isLeaf) => {
    const { classes } = this.props
    if (!isLeaf) return null
    switch (node.model.type) {
      case 'outflow':
        return <OutflowIcon className={classes.outflow} />
      case 'inflow':
        return <InflowIcon className={classes.inflow} />
      case 'loan':
        return <LoanIcon className={classes.loan} />
      default:
        return null
    }
  }

  getPredefinedFlowTitle = (node, isLeaf) => {
    if (!isLeaf) return node.model.title
    return !node.model.description ? (
      node.model.title
    ) : (
      <>
        {node.model.title}
        {node.model.description && (
          <HelpIcon key={`tooltip-${node.model.id}`} text={node.model.description} />
        )}
      </>
    )
  }

  render() {
    const { classes, values } = this.props
    const { template, selectedPreset } = values
    const tree = this.filterTree(this.state.search)
    return (
      <Observer>
        {() => (
          <div className={classes.root}>
            <Field name="flow.type">
              {(props) => (
                <Typography
                  variant="body2"
                  className={cn(classes.instructions, {
                    [classes.error]: fieldToTextField(props).error,
                  })}
                >
                  Select a setting:
                </Typography>
              )}
            </Field>

            <ExpansionPanel
              className={this.selectedClassName('predefined')}
              expanded={template === 'predefined'}
              onChange={this.onTemplateChange('predefined')}
            >
              <ExpansionPanelSummary classes={{ expanded: classes.expansionExpanded }}>
                {template === 'predefined' && <CheckCircleIcon className={classes.checkIcon} />}

                <Typography variant="subtitle1">
                  <Trans i18nKey="flows.addFlow.predefinedFlow.label" />
                </Typography>
              </ExpansionPanelSummary>
              <ExpansionPanelDetails classes={{ root: classes.expansionDetails }}>
                <Grid container spacing={0}>
                  <Grid item xs={7}>
                    <TextField
                      placeholder="Search flows"
                      fullWidth
                      className={classes.searchField}
                      onChange={this.onFilter}
                    />
                    <div className={classes.treeView}>
                      <TreeView
                        tree={tree}
                        selected={selectedPreset}
                        onSelect={this.onPredefinedFlowSelect}
                        getIcon={this.getPredefinedFlowIcon}
                        getTitle={this.getPredefinedFlowTitle}
                      />
                    </div>
                  </Grid>
                  <Grid item xs={5} className={classes.helper}>
                    <div>
                      <Typography variant="body2">
                        {selectedPreset ? null : (
                          <Trans i18nKey="flows.addFlow.predefinedFlow.description" />
                        )}
                      </Typography>
                      {selectedPreset && (
                        <Grid container spacing={1}>
                          <Grid item xs={12}>
                            <Typography variant="overline">
                              <Trans i18nKey="common.labels.name" />
                            </Typography>
                            <Typography variant="body2">
                              <FlowLabel type={selectedPreset.type}>
                                {selectedPreset.title}
                              </FlowLabel>
                            </Typography>
                          </Grid>
                          <Grid item xs={12}>
                            <Typography variant="overline">
                              <Trans i18nKey="flows.common.cashFlow.label" />
                            </Typography>
                            <Typography variant="body2">
                              {(
                                <Trans
                                  i18nKey={`flows.common.cashFlow.${selectedPreset.cashFlow}`}
                                />
                              ) || '–'}
                            </Typography>
                          </Grid>
                          <Grid item xs={12}>
                            <Typography variant="overline">
                              <Trans i18nKey="flows.common.profitLoss.label" />
                            </Typography>
                            <Typography variant="body2">
                              {(
                                <Trans
                                  i18nKey={`flows.common.profitLoss.${selectedPreset.profitLoss}`}
                                />
                              ) || '–'}
                            </Typography>
                          </Grid>
                          <Grid item xs={12}>
                            <Typography variant="overline">
                              <Trans i18nKey="flows.common.balanceSheet.label" />
                            </Typography>
                            <Typography variant="body2">
                              {(
                                <Trans
                                  i18nKey={`flows.common.balanceSheet.${selectedPreset.balanceSheet}`}
                                />
                              ) || '–'}
                            </Typography>
                          </Grid>
                        </Grid>
                      )}
                    </div>
                  </Grid>
                </Grid>
              </ExpansionPanelDetails>
            </ExpansionPanel>
            <ExpansionPanel
              className={this.selectedClassName('custom')}
              expanded={template === 'custom'}
              onChange={this.onTemplateChange('custom')}
            >
              <ExpansionPanelSummary classes={{ expanded: classes.expansionExpanded }}>
                {template === 'custom' && <CheckCircleIcon className={classes.checkIcon} />}
                <Typography variant="subtitle1">
                  <Trans i18nKey="flows.addFlow.customFlow.label" />
                </Typography>
              </ExpansionPanelSummary>
              <ExpansionPanelDetails classes={{ root: classes.expansionDetails }}>
                <Typography variant="body2">
                  <Trans i18nKey="flows.addFlow.customFlow.description" />
                </Typography>
                <div className={classes.flowCTA}>
                  <Chip
                    className="cta"
                    label={<Trans i18nKey="flows.common.type.inflow" />}
                    icon={<FlowLabel noLabel noTooltip type="inflow" />}
                    variant="outlined"
                    onClick={this.onCustomFlowSelect('inflow')}
                  />
                  <Chip
                    className="cta"
                    label={<Trans i18nKey="flows.common.type.outflow" />}
                    icon={<FlowLabel noLabel noTooltip type="outflow" />}
                    variant="outlined"
                    onClick={this.onCustomFlowSelect('outflow')}
                  />
                  <Chip
                    className="cta"
                    label={<Trans i18nKey="flows.common.type.capitalizedAsset" />}
                    icon={<FlowLabel noLabel noTooltip type="outflow" />}
                    variant="outlined"
                    onClick={this.onCustomFlowSelect('capitalized')}
                  />
                  <Chip
                    className="cta"
                    label={<Trans i18nKey="flows.common.type.loan" />}
                    icon={<FlowLabel noLabel noTooltip type="loan" />}
                    variant="outlined"
                    onClick={this.onCustomFlowSelect('loan')}
                  />
                </div>
              </ExpansionPanelDetails>
            </ExpansionPanel>
          </div>
        )}
      </Observer>
    )
  }
}

FlowTemplate.propTypes = {
  classes: PropTypes.object.isRequired,
  values: PropTypes.object.isRequired,
  setFieldValue: PropTypes.func.isRequired,
  onNext: PropTypes.func.isRequired,
}
const mapStateToProps = (stores) => ({
  flowPresetStore: stores.flowPresetStore,
})

export default compose(withStyles(styles), inject(mapStateToProps))(FlowTemplate)
