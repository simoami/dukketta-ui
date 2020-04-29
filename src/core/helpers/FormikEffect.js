import { connect } from 'formik'
import isEqual from 'lodash.isequal'
import { useEffect } from 'react'
import { usePrevious } from 'react-use'

/**
 * Use like tihs:
 * <Formik validate={validateCallback} {...props}>
 *   {props => (
 *     <>
 *       <FormikEffect onChange={onChange} />
 *
 * @param {*} param0
 */
const FormikEffect = ({ onChange, formik }) => {
  const { values } = formik
  const prevValues = usePrevious(values)

  useEffect(() => {
    // Don't run effect on form init
    if (prevValues && !isEqual(prevValues, values)) {
      onChange && onChange({ prevValues, values, formik })
    }
  }, [formik, onChange, prevValues, values])

  return null
}

export default connect(FormikEffect)
