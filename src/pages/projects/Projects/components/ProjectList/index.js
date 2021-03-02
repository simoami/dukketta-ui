import React from 'react'
import { compose } from 'recompose'
import PropTypes from 'prop-types'
import { inject, Observer } from 'mobx-react'
// Components
import { Grid } from '@material-ui/core'
import ProjectCard from '../ProjectCard'
import { ProjectRow } from '../ProjectRow'
import { ProjectHeader } from '../ProjectRow/ProjectHeader'

const ProjectList = ({ projects, viewMode }) => {
  const isList = viewMode === 'list'
  return (
    <Observer>
      {() => (
        <div style={{ flex: 1 }}>
          {isList
            ? (
              <>
                <ProjectHeader />
                {projects.map(project => (
                  <ProjectRow key={project.id} project={project} />
                ))}
              </>
            )
            : (
              <Grid container spacing={2}>
                {projects.map(project => (
                  <Grid key={project.id} item sm={12} md={6} lg={4}>
                    <ProjectCard project={project} />
                  </Grid>
                ))}
              </Grid>
            )}
        </div>
      )}
    </Observer>
  )
}

ProjectList.propTypes = {
  projects: PropTypes.arrayOf(PropTypes.object),
  viewMode: PropTypes.oneOf(['list', 'grid']),
}

const mapStateToProps = stores => ({
  projects: stores.projectStore.items,
})

export default compose(inject(mapStateToProps))(ProjectList)
