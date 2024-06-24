import { observable, action, computed, runInAction, makeObservable } from 'mobx'
import { ProjectService } from '@/core/services'
import { notifyInfo, notifyError } from '@/components/Notifications'
import { extractError } from '../helpers/common'
import { Project } from '../types'

export default class ProjectStore {
  items: Project[] = []
  item?: Project
  busy = false
  error?: Error

  constructor() {
    makeObservable(this, {
      items: observable,
      item: observable,
      busy: observable,
      error: observable,
      itemName: computed,
      getAll: action.bound,
      getById: action.bound,
      getByFlowId: action.bound,
      create: action,
      update: action,
      transferProject: action,
      destroy: action,
      addMembers: action,
      removeMember: action,
    })
  }

  get itemName() {
    return this.item && this.item.name
  }

  getAll = async () => {
    this.busy = true
    this.error = undefined

    try {
      const res = await ProjectService.list({
        sort: '-createdAt',
      })
      const {
        data: { projects },
      }: { data: { projects: Project[] } } = res
      runInAction(() => {
        this.items = projects.map((p) => Object.assign({ entities: [] }, p))
      })
      return projects
    } catch (err) {
      runInAction(() => (this.error = err))
      // notifyError(extractError(err));
      throw err
    } finally {
      runInAction(() => (this.busy = false))
    }
  }

  async getById(id: string, options: any) {
    this.busy = true
    // this.item= undefined;
    this.error = undefined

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

  async getByFlowId(flowId: string, options: any) {
    this.busy = true
    // this.item= undefined;
    this.error = undefined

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

  create = async (item: Project) => {
    this.busy = true
    this.error = undefined

    try {
      const res = await ProjectService.create(item)
      const {
        data: { project },
      } = res
      runInAction(() => {
        Object.assign(project, { entities: [] })
        this.item = project
      })
      notifyInfo(`Project "${project.name}" successfully created`)
      return project
    } catch (err) {
      runInAction(() => (this.error = err))
      notifyError(extractError(err))
      throw err
    } finally {
      runInAction(() => (this.busy = false))
    }
  }

  update = async (item: Project) => {
    this.busy = true
    this.error = undefined

    try {
      const res = await ProjectService.update(item.id, item)
      const {
        data: { project },
      }: { data: { project: Project } } = res
      runInAction(() => {
        this.item = Object.assign({ entities: [] }, project)
        const idx = this.items.findIndex((i) => i.id === project.id)
        this.items[idx] = this.item
      })
      notifyInfo(`Project "${project.name}" successfully updated`)
      return project
    } catch (err) {
      runInAction(() => (this.error = err))
      notifyError(extractError(err))
      throw err
    } finally {
      runInAction(() => (this.busy = false))
    }
  }

  transferProject = async (project: Project, targetMembershipId: string) => {
    try {
      await ProjectService.transferProject(project.id, targetMembershipId)
      notifyInfo('Project transfer requested')
      return project
    } catch (err) {
      notifyError(extractError(err))
      throw err
    }
  }

  destroy = async (item: Project) => {
    this.busy = true
    this.error = undefined

    try {
      await ProjectService.destroy(item.id)
      runInAction(() => {
        this.item = item
        this.items = this.items.filter((i) => i.id !== item.id)
      })
      notifyInfo(`Project "${item.name}" successfully deleted`)
      return item
    } catch (err) {
      runInAction(() => (this.error = err))
      notifyError(extractError(err))
      throw err
    } finally {
      runInAction(() => (this.busy = false))
    }
  }

  // @action.bound
  // addEntityToProjects(item) {
  //   const projectId = item.projectId
  //   const project = this.items.find(p => p.id === projectId)
  //   if (project) {
  //     project.entities = (project.entities || []).concat(item)
  //   }
  // }

  // @action.bound
  // updateEntityInProjects(item) {
  //   const projectId = item.projectId
  //   const project = this.items.find(p => p.id === projectId)
  //   if (project) {
  //     const idx = project.entities.findIndex(i => i.id === item.id)
  //     project.entities[idx] = item
  //   }
  // }

  // @action.bound
  // removeEntityFromProjects(item) {
  //   const entityId = item.id
  //   const projectId = item.projectId
  //   const project = this.items.find(p => p.id === projectId)
  //   if (project) {
  //     project.entities.replace(project.entities.filter(e => e.id !== entityId))
  //   }
  // }

  addMembers = async (project: Project, members: any[]) => {
    this.busy = true
    this.error = undefined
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
  }

  removeMember = async (project: Project, membershipId: string) => {
    this.busy = true
    this.error = undefined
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
  }
}
