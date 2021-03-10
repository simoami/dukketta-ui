import { observable, action, computed, runInAction } from 'mobx'
import { ProjectService, EntityService } from 'core/services'
import { notifyInfo, notifyError } from 'components/Notifications'
import { extractError } from '../helpers/common'

export default class ProjectStore {
  @observable items = [];
  @observable item = null;
  @observable busy = false;
  @observable error = null;

  constructor(authStore) {
    this.authStore = authStore
  }

  @computed get itemName() {
    return this.item && this.item.name
  }

  @action.bound
  setActive(item) {
    this.item = item
  }

  @action.bound
  getAll = async () => {
    this.busy = true
    this.error = null

    try {
      const res = await ProjectService.list({
        sort: '-createdAt',
      })
      const {
        data: { projects },
      } = res
      runInAction(() => {
        this.items = projects.map(p => Object.assign({ entities: [] }, p))
      })
      return projects
    } catch (err) {
      runInAction(() => (this.error = err))
      // notifyError(extractError(err));
      throw err
    } finally {
      runInAction(() => (this.busy = false))
    }
  };

  @action.bound
  async getById(id, options) {
    this.busy = true
    // this.item = null;
    this.error = null

    try {
      const res = await ProjectService.get(id, options)
      const {
        data: { project },
      } = res
      runInAction(() => {
        this.busy = false
        this.item = project
        // const idx = this.items.findIndex(i => i.id === item.id);
        // this.items[idx] = item;
      })
      return res.data
    } catch (err) {
      runInAction(() => {
        this.busy = false
        this.error = err
        // const message = err.response.data.error || err.message;
        // notifyError(message);
      })
      throw err
    } finally {
      runInAction(() => (this.busy = false))
    }
  }

  @action.bound
  async getByFlowId(flowId, options) {
    this.busy = true
    // this.item = null;
    this.error = null

    try {
      const res = await ProjectService.getByFlowId(flowId, options)
      const {
        data: { project },
      } = res
      runInAction(() => {
        this.busy = false
        this.item = project
        // const idx = this.items.findIndex(i => i.id === item.id);
        // this.items[idx] = item;
      })
      return res.data
    } catch (err) {
      runInAction(() => {
        this.busy = false
        this.error = err
        // const message = err.response.data.error || err.message;
        // notifyError(message);
      })
      throw err
    } finally {
      runInAction(() => (this.busy = false))
    }
  }

  @action
  create = async item => {
    this.busy = true
    this.error = null

    try {
      const res = await ProjectService.create(item)
      const {
        data: { project },
      } = res
      runInAction(() => {
        Object.assign(project, { entities: [] })
        this.item = project
      })
      notifyInfo(
        `Project "${project.name}" successfully created`
      )
      return project
    } catch (err) {
      runInAction(() => (this.error = err))
      notifyError(extractError(err))
      throw err
    } finally {
      runInAction(() => (this.busy = false))
    }
  };

  @action
  update = async item => {
    this.busy = true
    this.error = null

    try {
      const res = await ProjectService.update(item.id, item)
      const {
        data: { project },
      } = res
      runInAction(() => {
        this.item = Object.assign({ entities: [] }, project)
        const idx = this.items.findIndex(i => i.id === project.id)
        this.items[idx] = this.item
      })
      notifyInfo(
        `Project "${project.name}" successfully updated`
      )
      return project
    } catch (err) {
      runInAction(() => (this.error = err))
      notifyError(extractError(err))
      throw err
    } finally {
      runInAction(() => (this.busy = false))
    }
  };

  @action
  updateVisibility = async item => {
    this.busy = true
    this.error = null

    try {
      await ProjectService.updateVisibility(item)
      notifyInfo('Visibility updated')
      return item
    } catch (err) {
      runInAction(() => (this.error = err))
      notifyError(extractError(err))
      throw err
    } finally {
      runInAction(() => (this.busy = false))
    }
  };

  @action
  transferProject = async (project, targetMembershipId) => {
    try {
      await ProjectService.transferProject(project.id, targetMembershipId)
      notifyInfo('Project transfer requested')
      return project
    } catch (err) {
      notifyError(extractError(err))
      throw err
    }
  };

  @action
  destroy = async item => {
    this.busy = true
    this.error = null

    try {
      await ProjectService.destroy(item.id)
      runInAction(() => {
        this.item = item
        this.items = this.items.filter(i => i.id !== item.id)
      })
      notifyInfo(
        `Project "${item.name}" successfully deleted`
      )
      return item
    } catch (err) {
      runInAction(() => (this.error = err))
      notifyError(extractError(err))
      throw err
    } finally {
      runInAction(() => (this.busy = false))
    }
  };

  @action
  deleteProjectEntity = async item => {
    this.busy = true
    this.error = null

    try {
      await EntityService.destroy(item.id)
      this.removeEntityFromProjects(item)
      notifyInfo(`Entity "${item.name}" successfully deleted`)
      return item
    } catch (err) {
      runInAction(() => (this.error = err))
      notifyError(extractError(err))
      throw err
    } finally {
      runInAction(() => (this.busy = false))
    }
  };

  @action.bound
  addEntityToProjects(item) {
    const projectId = item.projectId
    const project = this.items.find(p => p.id === projectId)
    if (project) {
      project.entities = (project.entities || []).concat(item)
    }
  }

  @action.bound
  updateEntityInProjects(item) {
    const projectId = item.projectId
    const project = this.items.find(p => p.id === projectId)
    if (project) {
      const idx = project.entities.findIndex(i => i.id === item.id)
      project.entities[idx] = item
    }
  }

  @action.bound
  removeEntityFromProjects(item) {
    const entityId = item.id
    const projectId = item.projectId
    const project = this.items.find(p => p.id === projectId)
    if (project) {
      project.entities.replace(project.entities.filter(e => e.id !== entityId))
    }
  }

  @action
  addMembers = async (project, members) => {
    this.busy = true
    this.error = null
    try {
      const res = await ProjectService.addMembers(project.id, members)
      const {
        data: { members: added },
      } = res
      notifyInfo(`${added.length} members added to project`)
      return members
    } catch (err) {
      runInAction(() => (this.error = err))
      notifyError(extractError(err))
      throw err
    } finally {
      runInAction(() => (this.busy = false))
    }
  };

  @action
  removeMember = async (project, membershipId) => {
    this.busy = true
    this.error = null
    try {
      await ProjectService.removeMember(project.id, membershipId)
      notifyInfo('Member successfully removed from the project')
    } catch (err) {
      runInAction(() => (this.error = err))
      notifyError(extractError(err))
      throw err
    } finally {
      runInAction(() => (this.busy = false))
    }
  };
}
