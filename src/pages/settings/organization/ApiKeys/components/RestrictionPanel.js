import React from 'react'
import PropTypes from 'prop-types'
import { Field, FieldArray } from 'formik'
import { IconButton, TextField, Button } from '@material-ui/core'
import AddIcon from '@material-ui/icons/AddCircleOutline'
import ClearIcon from '@material-ui/icons/Clear'
import { fieldToTextField } from 'core/helpers/form'
import EmptyState from 'components/EmptyState'
import { PanelItem, PanelHeader, Panel } from 'components/Panel'

const RestrictionPanel = ({ name, title, placeholder, values }) => {
  return (
    <Panel variant="outlined">
      <FieldArray name={name}>
        {({ push, remove }) => (
          <>
            <PanelHeader title={title} hasButtons>
              <Button
                size="small"
                variant="outlined"
                color="primary"
                startIcon={<AddIcon />}
                onClick={() => push('')}
              >
                New Restriction
              </Button>
            </PanelHeader>
            {
              values[name] &&
              values[name].map((restriction, index) => (
                <PanelItem key={`${name}${index}`} flex flexDirection="row">
                  <Field name={`${name}[${index}]`}>
                    {props => (
                      <TextField
                        fullWidth
                        size="small"
                        margin="none"
                        variant="outlined"
                        placeholder={placeholder}
                        {...fieldToTextField(props)}
                      />
                    )}
                  </Field>
                  <IconButton onClick={() => remove(index)}>
                    <ClearIcon />
                  </IconButton>
                </PanelItem>
              ))
            }
            {
              !values[name] || !values[name].length
                ? <EmptyState size="narrow" description="No restrictions applied" />
                : null
            }
          </>
        )}
      </FieldArray>
    </Panel>
  )
}

RestrictionPanel.propTypes = {
  name: PropTypes.string,
  title: PropTypes.string,
  placeholder: PropTypes.string,
  values: PropTypes.object,
}

export default RestrictionPanel
