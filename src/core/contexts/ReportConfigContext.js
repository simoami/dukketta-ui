import React, { useContext } from 'react'

export const ReportConfigContext = React.createContext({})
export const useReportConfig = () => useContext(ReportConfigContext)
