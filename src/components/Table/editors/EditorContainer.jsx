import React from 'react'
import PropTypes from 'prop-types'
import { isFunction, isKeyPrintable, isCtrlKeyHeldDown } from '@/core/helpers/common'
import classnames from 'classnames'
import SimpleTextEditor from './SimpleTextEditor'
import SimpleNumericEditor from './SimpleNumericEditor'

class EditorContainer extends React.Component {
  // static displayName = 'EditorContainer';

  static propTypes = {
    rowIdx: PropTypes.number,
    rowData: PropTypes.object.isRequired,
    value: PropTypes.oneOfType([
      PropTypes.string,
      PropTypes.number,
      PropTypes.object,
      PropTypes.bool,
    ]).isRequired,
    cellMetaData: PropTypes.shape({
      selected: PropTypes.object.isRequired,
      onCellClick: PropTypes.func,
      onCellDoubleClick: PropTypes.func,
      onCommitCancel: PropTypes.func,
      onCommit: PropTypes.func,
    }).isRequired,
    column: PropTypes.object.isRequired,
    height: PropTypes.number.isRequired,
    onGridKeyDown: PropTypes.func,
  }

  state = { isInvalid: false }
  changeCommitted = false
  changeCanceled = false
  editorRef = React.createRef()
  value = null

  shouldComponentUpdate(nextProps) {
    return (
      nextProps.rowData !== this.props.rowData ||
      nextProps.rowIdx !== this.props.rowIdx ||
      nextProps.value !== this.props.value
    )
  }

  componentDidMount() {
    const inputNode = this.getInputNode()
    if (inputNode !== undefined) {
      this.setTextInputFocus()
      if (!this.getEditor().disableContainerStyles) {
        inputNode.className += ' editor-main'
        inputNode.style.height = `${this.props.height - 2}px`
      }
    }
  }

  componentWillUnmount() {
    if (!this.changeCommitted && !this.changeCanceled) {
      this.commit({ key: 'Enter' })
    }
  }

  isKeyExplicitlyHandled = (key) => {
    return isFunction(this[`onPress${key}`])
  }

  checkAndCall = (methodName, args) => {
    if (isFunction(this[methodName])) {
      this[methodName](args)
    }
  }

  onKeyDown = (e) => {
    if (isCtrlKeyHeldDown(e)) {
      this.checkAndCall('onPressKeyWithCtrl', e)
    } else if (this.isKeyExplicitlyHandled(e.key)) {
      // break up individual keyPress events to have their own specific callbacks
      const callBack = `onPress${e.key}`
      this.checkAndCall(callBack, e)
    } else if (isKeyPrintable(e.keyCode)) {
      this.checkAndCall('onPressChar', e)
    }

    // Track which keys are currently down for shift clicking etc
    this._keysDown = this._keysDown || {}
    this._keysDown[e.keyCode] = true
    if (isFunction(this.props.onGridKeyDown)) {
      this.props.onGridKeyDown(e)
    }
  }

  createEditor = () => {
    this.value = this.getInitialValue()

    const editorProps = {
      ref: this.editorRef,
      column: this.props.column,
      value: this.value,
      onCommit: this.commit,
      onCommitCancel: this.commitCancel,
      rowMetaData: this.getRowMetaData(),
      rowData: this.props.rowData,
      height: this.props.height,
      onBlur: this.commit,
      onOverrideKeyDown: this.onKeyDown,
      setInputNode: this.setInputNode,
      setValue: this.setValue,
      onKeyDown: () => {},
      commit: () => {},
    }

    const CustomEditor = this.props.column.editor
    // return custom column editor or SimpleEditor if none specified
    if (React.isValidElement(CustomEditor)) {
      return React.cloneElement(CustomEditor, editorProps)
    }
    if (isFunction(CustomEditor)) {
      return <CustomEditor {...editorProps} />
    }
    if (CustomEditor === 'numeric') {
      return <SimpleNumericEditor onKeyDown={() => {}} commit={() => {}} {...editorProps} />
    }
    return <SimpleTextEditor onKeyDown={() => {}} commit={() => {}} {...editorProps} />
  }

  onPressEnter = () => {
    this.commit({ key: 'Enter' })
  }

  onPressTab = () => {
    this.commit({ key: 'Tab' })
  }

  onPressEscape = (e) => {
    if (!this.editorIsSelectOpen()) {
      this.commitCancel()
    } else {
      // prevent event from bubbling if editor has results to select
      e.stopPropagation()
    }
  }

  onPressArrowDown = (e) => {
    if (this.editorHasResults()) {
      // dont want to propogate as that then moves us round the grid
      e.stopPropagation()
    } else {
      this.commit(e)
    }
  }

  onPressArrowUp = (e) => {
    if (this.editorHasResults()) {
      // dont want to propogate as that then moves us round the grid
      e.stopPropagation()
    } else {
      this.commit(e)
    }
  }

  onPressArrowLeft = (e) => {
    // prevent event propogation. this disables left cell navigation
    if (!this.isCaretAtBeginningOfInput()) {
      e.stopPropagation()
    } else {
      this.commit(e)
    }
  }

  onPressArrowRight = (e) => {
    // prevent event propogation. this disables right cell navigation
    if (!this.isCaretAtEndOfInput()) {
      e.stopPropagation()
    } else {
      this.commit(e)
    }
  }

  editorHasResults = () => {
    if (isFunction(this.getEditor().hasResults)) {
      return this.getEditor().hasResults()
    }

    return false
  }

  editorIsSelectOpen = () => {
    if (isFunction(this.getEditor().isSelectOpen)) {
      return this.getEditor().isSelectOpen()
    }

    return false
  }

  getRowMetaData = () => {
    // clone row data so editor cannot actually change this
    // convention based method to get corresponding Id or Name of any Name or Id property
    if (typeof this.props.column.getRowMetaData === 'function') {
      return this.props.column.getRowMetaData(
        this.props.rowData,
        this.props.column,
        this.props.rowIdx,
      )
    }
  }

  getEditor = () => {
    return this.editorRef.current
  }

  getInputNode = () => {
    return this.inputNode // this.getEditor().getInputNode();
  }

  setInputNode = (node) => {
    this.inputNode = node
  }

  setValue = (value) => {
    this.value = value
  }

  getInitialValue = () => {
    const selected = this.props.cellMetaData.selected
    const keyCode = selected.initialKeyCode
    if (keyCode === 'Delete' || keyCode === 'Backspace') {
      return ''
    } else if (keyCode === 'Enter') {
      return this.props.value
    }

    const text = keyCode ? String.fromCharCode(keyCode) : this.props.value
    return text
  }

  getContainerClass = () => {
    return classnames({
      'has-error': this.state.isInvalid === true,
    })
  }

  commit = (args) => {
    const opts = args || {}
    const updated = this.value

    if (this.isNewValueValid(updated)) {
      this.changeCommitted = true
      const cellKey = this.props.column.key
      this.props.cellMetaData.onCommit({
        cellKey,
        rowIdx: this.props.rowIdx,
        updated,
        key: opts.key,
      })
    }
  }

  commitCancel = () => {
    this.changeCanceled = true
    this.props.cellMetaData.onCommitCancel()
  }

  isNewValueValid = (value) => {
    if (isFunction(this.getEditor().validate)) {
      const isValid = this.getEditor().validate(value)
      this.setState({ isInvalid: !isValid })
      return isValid
    }

    return true
  }

  setCaretAtEndOfInput = () => {
    const input = this.getInputNode()
    // taken from http://stackoverflow.com/questions/511088/use-javascript-to-place-cursor-at-end-of-text-in-text-input-element
    const txtLength = input.value.length
    if (input.setSelectionRange) {
      input.setSelectionRange(txtLength, txtLength)
    } else if (input.createTextRange) {
      const fieldRange = input.createTextRange()
      fieldRange.moveStart('character', txtLength)
      fieldRange.collapse()
      fieldRange.select()
    }
  }

  isCaretAtBeginningOfInput = () => {
    const inputNode = this.getInputNode()
    return inputNode.selectionStart === inputNode.selectionEnd && inputNode.selectionStart === 0
  }

  isCaretAtEndOfInput = () => {
    const inputNode = this.getInputNode()
    return inputNode.selectionStart === inputNode.value.length
  }

  isBodyClicked = (e) => {
    const relatedTarget = this.getRelatedTarget(e)
    return relatedTarget === null
  }

  isViewportClicked = (e) => {
    const relatedTarget = this.getRelatedTarget(e)
    return relatedTarget.className.indexOf('react-grid-Viewport') > -1
  }

  isClickInsideEditor = (e) => {
    const relatedTarget = this.getRelatedTarget(e)
    return (
      e.currentTarget.contains(relatedTarget) ||
      relatedTarget.className.indexOf('editing') > -1 ||
      relatedTarget.className.indexOf('react-grid-Cell') > -1
    )
  }

  getRelatedTarget = (e) => {
    return e.relatedTarget || e.explicitOriginalTarget || document.activeElement // IE11
  }

  handleRightClick = (e) => {
    e.stopPropagation()
  }

  handleBlur = (e) => {
    e.stopPropagation()
    if (this.isBodyClicked(e)) {
      this.commit(e)
    }

    if (!this.isBodyClicked(e)) {
      // prevent null reference
      if (this.isViewportClicked(e) || !this.isClickInsideEditor(e)) {
        this.commit(e)
      }
    }
  }

  setTextInputFocus = () => {
    const selected = this.props.cellMetaData.selected
    const keyCode = selected.initialKeyCode
    const inputNode = this.getInputNode()
    inputNode.focus()
    if (inputNode.tagName === 'INPUT') {
      if (!isKeyPrintable(keyCode)) {
        inputNode.focus()
        inputNode.select()
      } else {
        inputNode.select()
      }
    }
  }

  renderStatusIcon = () => {
    if (this.state.isInvalid === true) {
      return <span className="glyphicon glyphicon-remove form-control-feedback" />
    }
  }

  render() {
    return (
      <div
        className={this.getContainerClass()}
        onBlur={this.handleBlur}
        onKeyDown={this.onKeyDown}
        onContextMenu={this.handleRightClick}
      >
        {this.createEditor()}
        {this.renderStatusIcon()}
      </div>
    )
  }
}

export default EditorContainer
