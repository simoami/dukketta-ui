import React from 'react'
import PropTypes from 'prop-types'
import Group from 'components/ReportComponents/Group'
import SectionRow from 'components/ReportComponents/SectionRow'
import DataRow from 'components/ReportComponents/DataRow'
import FlowRow from 'components/ReportComponents/FlowRow'
import SectionSubtotalRow from 'components/ReportComponents/SectionSubtotalRow'

export default function ReportItem({ report, type, level = 0 }) {
  if (report.type === 'category') {
    return (
      <Group
        key={report.id}
        title={report.title}
        collapsible={report.collapsible}
        collapsed={report.collapsed}
        hasLineItems={report.hasLineItems}
        type={type}
      >
        {report.items.map((entry, index) => (
          <ReportItem key={index} type={type} report={entry} />
        ))}
        {report.totalLabel && (
          <SectionSubtotalRow
            title={report.totalLabel}
            data={report.total.toJS()}
            align="right"
          />
        )}
      </Group>
    )
  }
  if (report.type === 'section') {
    return (
      <SectionRow
        key={report.id}
        title={report.title}
        variant="secondary"
        collapsible={report.collapsible}
        collapsed={report.collapsed}
        hasLineItems={report.hasLineItems}
        type={type}
        margin
      >
        {report.items.map((entry, index) => (
          <ReportItem key={index} type={type} report={entry} level={level} />
        ))}
        {report.totalLabel && (
          <SectionSubtotalRow
            title={report.totalLabel}
            data={report.total.toJS()}
            align="right"
          />
        )}
      </SectionRow>
    )
  }
  if (['item', 'entity', 'group'].includes(report.type)) {
    return (
      <DataRow
        key={report.id}
        title={report.title}
        data={report.total.toJS()}
        hasLineItems={report.type !== 'item' || report.hasLineItems}
        indent={level}
        type={type}
      >
        {(report.flows || report.items).map((entry, index) => (
          <ReportItem key={index} report={entry} level={level + 1} />
        ))}
      </DataRow>
    )
  }
  if (report.type === 'total') {
    return (
      <Group key={report.id}>
        <SectionSubtotalRow
          title={report.totalLabel}
          data={report.total.toJS()}
          align="right"
          variant="standalone"
        />
      </Group>
    )
  }
  return (
    <FlowRow
      key={report.id}
      flow={report}
      data={report.total.toJS()}
      indent={level}
    />
  )
}

ReportItem.propTypes = {
  report: PropTypes.object,
  level: PropTypes.number,
  type: PropTypes.oneOf(['project', 'flow']),
}
