import ProjectSidebar from 'components/ProjectSidebar'
import React from 'react'

const pathPrefix = '/projects'

const navigation = ({ t, project }) => {
  return [
    {
      name: t('Project'),
      id: 'project',
      items: [
        {
          id: 'summary',
          title: t('Summary'),
          path: `${pathPrefix}/${project?.id}`,
          index: true,
          description: t(''),
        },
        {
          id: 'reports',
          path: `${pathPrefix}/${project?.id}/reports`,
          // path: `/reports/project/${project?.id}`,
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
          component: <ProjectSidebar />,
        },
      ],
    },
  ]
}

export default navigation
