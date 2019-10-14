import React, { useContext } from 'react'

const ReportConfigContext = React.createContext({})
export const { Provider, Consumer } = ReportConfigContext
export const useReportConfig = () => useContext(ReportConfigContext)
export default ReportConfigContext
