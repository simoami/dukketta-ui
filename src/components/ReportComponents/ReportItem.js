import React from 'react';
import Group                  from 'components/ReportComponents/Group';
import SectionRow             from 'components/ReportComponents/SectionRow';
import DataRow             from 'components/ReportComponents/DataRow';
import FlowRow             from 'components/ReportComponents/FlowRow';
import SectionSubtotalRow          from 'components/ReportComponents/SectionSubtotalRow';

export default function ReportItem(reportItem, level = 0) {

  if (reportItem.type === 'group') {
    return (
      <Group key={reportItem.id} title={reportItem.title}>
        { reportItem.items.map((entry) => ReportItem(entry)) }
        { reportItem.totalLabel && <SectionSubtotalRow title={reportItem.totalLabel} data={reportItem.total.toJS()} align="right" /> }
      </Group>
    );
  }
  if (reportItem.type === 'section') {
    return (
      <SectionRow key={reportItem.id} title={reportItem.title} variant="secondary" margin>
        { reportItem.items.map((entry) => ReportItem(entry, level)) }
        { reportItem.totalLabel && <SectionSubtotalRow title={reportItem.totalLabel} data={reportItem.total.toJS()} align="right" /> }
      </SectionRow>
    );
  }
  if (['item', 'entity', 'assembly'].indexOf(reportItem.type) > -1) {
    return (
      <DataRow key={reportItem.id} title={reportItem.title} data={reportItem.total.toJS()} indent={level}>
        { (reportItem.flows || reportItem.items).map((entry) => ReportItem(entry, level + 1)) }
      </DataRow>
    );
  }
  if (reportItem.type === 'total') {
    return (
      <Group key={reportItem.id}>
        <SectionSubtotalRow title={reportItem.totalLabel} data={reportItem.total.toJS()} align="right" variant="standalone" />
      </Group>
    );
  }
  return (
    <FlowRow key={reportItem.id} flow={reportItem} data={reportItem.total.toJS()} indent={level} />
  );
}
