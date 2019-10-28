import * as AccountService from './account.service'
import * as UserService from './user.service'
import * as MemberService from './member.service'
import * as DashboardService from './dashboard.service'
import * as ProjectService from './project.service'
import * as EntityService from './entity.service'
import * as GroupService from './group.service'
import * as FlowService from './flow.service'
import * as FlowPresetService from './flow-preset.service'
import * as ReportService from './report.service'
import * as ProjectTemplateService from './project-template.service'
import ApiService from './api.service'

const apiServer = __CONFIG__.apiServer
const baseUrl = `${apiServer.url}${apiServer.basePath}`

ApiService.init(baseUrl)

export {
  ApiService,
  AccountService,
  UserService,
  MemberService,
  DashboardService,
  ProjectService,
  EntityService,
  GroupService,
  FlowService,
  FlowPresetService,
  ReportService,
  ProjectTemplateService,
}
