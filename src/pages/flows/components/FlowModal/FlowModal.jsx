import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { inject, Observer } from 'mobx-react'
import compose from '@shopify/react-compose'
import { Trans } from 'react-i18next'
import { extractError, omit } from '@/core/helpers/common'
import { FlowModalSchema } from '@/core/helpers/validations'
import Dialog from '@material-ui/core/Dialog'
import DialogTitle from '@material-ui/core/DialogTitle'
import DialogContent from '@material-ui/core/DialogContent'
import DialogActions from '@material-ui/core/DialogActions'
import { notifyError } from '@/components/Notifications'
import { useCreateFlow } from '@/core/api/flows'
import FlowTemplate from './steps/FlowTemplate'
import FlowSummary from './steps/FlowSummary'
import FlowSettings from './steps/FlowSettings'
import Wizard, { WizardStep } from './Wizard'

// const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));
let openFn

const FlowModal = ({ viewStore, flowPresetStore, ...props }) => {
  const [open, setOpen] = useState(false)
  const confirmFn = useRef(null)
  const projectIdRef = useRef(null)
  const groupIdRef = useRef(null)
  const { mutate: createFlow } = useCreateFlow()

  const handleClose = useCallback(() => {
    setOpen(false)
    confirmFn.current = null
  }, [])

  const openModal = useCallback(({ projectId, groupId, onConfirm }) => {
    setOpen(true)
    projectIdRef.current = projectId
    groupIdRef.current = groupId
    confirmFn.current = onConfirm
  }, [])

  const initialValues = useMemo(
    () => ({
      flow: {
        groupId: groupIdRef?.current || '', // empty string instead of null to please mui select field empty value
      },
      template: null,
      selectedPreset: null,
    }),
    [groupIdRef],
  )

  useEffect(() => {
    openFn = openModal
  }, [openModal])

  const handleEnter = useCallback(() => flowPresetStore.getAll(), [flowPresetStore])

  const handleSubmit = useCallback(
    async (values, { setSubmitting }) => {
      try {
        const flow = await createFlow({ flow: values.flow, projectId: projectIdRef.current })
        setOpen(false)
        typeof confirmFn.current === 'function' && confirmFn.current(flow)
      } catch (err) {
        notifyError(extractError(err))
        throw err
      } finally {
        setSubmitting(false)
      }
    },
    [createFlow],
  )

  return (
    <Observer>
      {() => (
        <Dialog
          open={open}
          modal="true"
          aria-labelledby="add-flow-dialog"
          onClose={handleClose}
          onEnter={handleEnter}
          {...omit(props, 'flowPresetStore', 'createFlow')}
        >
          <DialogTitle>Add Flow</DialogTitle>
          <Wizard
            initialValues={initialValues}
            validationSchema={FlowModalSchema()}
            enableReinitialize
            contentWrapper={DialogContent}
            actionsWrapper={DialogActions}
            onCancel={handleClose}
            onSubmit={handleSubmit}
          >
            <WizardStep
              title={<Trans i18nKey="flows.addFlow.steps.selectSetting" />}
              fields={['selectedPreset', 'template', 'flow.type']}
              disableNextStepOnInvalid
            >
              {({ values, setFieldValue, onNext }) => (
                <FlowTemplate values={values} setFieldValue={setFieldValue} onNext={onNext} />
              )}
            </WizardStep>

            <WizardStep
              title={<Trans i18nKey="flows.addFlow.steps.configure" />}
              fields={[
                'flow.name',
                'flow.description',
                'flow.groupId',
                'flow.cashFlow',
                'flow.balanceSheet',
                'flow.balanceSheetSubcategory',
                'flow.profitLoss',
                'flow.profitLossSubcategory',
              ]}
            >
              {({ values, setFieldValue }) => (
                <FlowSettings
                  projectId={projectIdRef.current}
                  values={values}
                  setFieldValue={setFieldValue}
                />
              )}
            </WizardStep>

            <WizardStep title={<Trans i18nKey="flows.addFlow.steps.review" />}>
              {({ values }) => <FlowSummary values={values} />}
            </WizardStep>
          </Wizard>
        </Dialog>
      )}
    </Observer>
  )
}

export function open({ projectId, groupId, onConfirm }) {
  openFn({ projectId, groupId, onConfirm })
}

const mapStateToProps = (stores) => ({
  viewStore: stores.viewStore,
  flowPresetStore: stores.flowPresetStore,
})

export default compose(inject(mapStateToProps))(FlowModal)
