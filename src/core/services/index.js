import ApiService from './api.service'
import * as TokenService from './token.service'
import * as AuthService from './auth.service'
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
import * as OrganizationService from './organization.service'
import * as ApiKeyService from './api-key.service'

const apiServer = __CONFIG__.apiServer
const baseUrl = `${apiServer.url}${apiServer.basePath}`

ApiService.init(baseUrl)

export {
  ApiService,
  TokenService,
  AuthService,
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
  OrganizationService,
  ApiKeyService,
}
