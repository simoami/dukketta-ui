import React, { useRef, useState, useEffect, useContext } from 'react'
import PropTypes from 'prop-types'
import { makeStyles } from '@material-ui/core/styles'
import { Formik, Form, getIn, setIn } from 'formik'
import Stepper from '@material-ui/core/Stepper'
import Step from '@material-ui/core/Step'
import StepLabel from '@material-ui/core/StepLabel'
import Divider from '@material-ui/core/Divider'
import { Trans } from 'react-i18next'
import Button from '@/components/Button'

export const WizardContext = React.createContext()

const useStyles = makeStyles((theme) => ({
  stepper: {
    backgroundColor: theme.standards.colors.gray[200],
    paddingTop: theme.spacing(2),
    paddingBottom: theme.spacing(2),
  },
}))

function Wizard(props) {
  const {
    initialValues,
    onSubmit: onSubmitProp,
    onCancel,
    children,
    contentWrapper: ContentWrapper = 'div',
    actionsWrapper: ActionsWrapper = 'div',
    ...rest
  } = props
  const classes = useStyles()
  const [step, setStep] = useState(0)
  const formikBagRef = useRef()
  const steps = React.Children.toArray(children)
  const activeStep = steps[step]

  const isLastStep = step === React.Children.count(children) - 1
  const onPrevious = () => setStep(Math.max(step - 1, 0))

  const onNext = () => {
    setStep(Math.min(step + 1, children.length - 1))
  }

  const isStepValid = (activeStep, errors) => {
    const fields = activeStep.props.fields || []
    return fields.every((name) => !getIn(errors, name))
  }

  const validateStep = async (options) => {
    const { setTouched, validateForm, values } = options
    let errors
    const fields = activeStep.props.fields || []
    await setTouched(fields.reduce((acc, curr) => setIn(acc, curr, true), {}))
    if (activeStep.props.validate) {
      errors = activeStep.props.validate(values)
    } else {
      errors = await validateForm()
    }
    // setErrors(errors);
    return isStepValid(activeStep, errors)
  }

  const validateAndNext = (options) => async () => {
    const isValid = await validateStep(options)
    if (isValid) {
      onNext()
    }
  }

  const invalidateAndPrevious = (options) => async () => {
    const { setTouched } = options
    const fields = activeStep.props.fields || []
    await setTouched(fields.reduce((acc, curr) => setIn(acc, curr, false), {}))
    onPrevious()
  }

  const handleSubmit = (values, bag) => {
    if (isLastStep) {
      return onSubmitProp(values, bag)
    } else {
      bag.setTouched({})
      bag.setSubmitting(false)
      onNext(values)
    }
  }

  const stepsLabels = steps.map((s, index) => (
    <Step key={index}>
      <StepLabel>{s.props.title}</StepLabel>
    </Step>
  ))

  // perform initial form validation
  useEffect(() => {
    if (formikBagRef.current) {
      formikBagRef.current.validateForm()
    }
  }, [])

  return (
    <>
      <Stepper activeStep={step} className={classes.stepper}>
        {stepsLabels}
      </Stepper>
      <Divider />
      <Formik
        innerRef={formikBagRef}
        initialValues={initialValues}
        // validate={validate}
        onSubmit={handleSubmit}
        {...rest}
      >
        {(formik) => (
          <Form>
            <WizardContext.Provider
              value={{
                ...formik,
                step,
                isLastStep,
                onPrevious,
                onNext,
                onCancel,
                onSubmit: handleSubmit,
              }}
            >
              <ContentWrapper>{activeStep}</ContentWrapper>
              <ActionsWrapper className="actions">
                <Button color="primary" onClick={onCancel}>
                  <Trans i18nKey="common.actions.cancel" />
                </Button>
                <Button
                  color="primary"
                  disabled={step === 0}
                  onClick={invalidateAndPrevious(formik)}
                >
                  <Trans i18nKey="common.actions.back" />
                </Button>
                {!isLastStep && (
                  <Button
                    color="primary"
                    variant="contained"
                    onClick={validateAndNext(formik)}
                    disabled={
                      activeStep.props.disableNextStepOnInvalid &&
                      !isStepValid(activeStep, formik.errors)
                    }
                  >
                    <Trans i18nKey="common.actions.next" />
                  </Button>
                )}
                {isLastStep && (
                  <Button
                    color="primary"
                    variant="contained"
                    type="submit"
                    busy={formik.isSubmitting}
                    disabled={!formik.isValid}
                  >
                    <Trans i18nKey="common.actions.create" />
                  </Button>
                )}
              </ActionsWrapper>
            </WizardContext.Provider>
          </Form>
        )}
      </Formik>
    </>
  )
}

/**
 * WizardStep - Component wrapper with Render Prop that passes the wizard props from context.
 * @param children
 * @returns {{children(*)}}
 * @constructor
 */
export const WizardStep = ({ children }) => {
  const wizardProps = useContext(WizardContext)
  return children(wizardProps)
}

WizardStep.propTypes = {
  children: PropTypes.func.isRequired,
  disableNextStepOnInvalid: PropTypes.bool,
}

export default Wizard
