import React from 'react'
import ProjectSidebar from '@/components/ProjectSidebar'

const navigation = ({ t, project, match }) => {
  return [
    {
      name: t('Project'),
      id: 'project',
      items: [
        {
          id: 'summary',
          title: t('Summary'),
          path: `/${match.params.tenantId}/projects/${project?.id}`,
          index: true,
          description: t(''),
        },
        {
          id: 'reports',
          // path: `${pathPrefix}/${project?.id}/reports`,
          path: `/${match.params.tenantId}/projects/${project?.id}/reports/pl`,
          title: t('Reports'),
          description: t('Access project reports'),
        },
      ],
    },
    {
      id: 'structure',
      name: t('Structure'),
      items: [
        {
          id: 'projecttree',
          // component: <ProjectTree project={project} />,
          component: <ProjectSidebar project={project} />,
        },
      ],
    },
  ]
}

export default navigation
