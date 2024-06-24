import { observable, action, computed, makeObservable } from 'mobx';
import Cookies from 'js-cookie'

const GLOBAL_SIDEBAR_COOKIE_KEY = 'sidebarExpanded'
const COOKIE_ENABLED = '1'
const COOKIE_DISABLED = '0'

export default class ViewStore {
  selected?: Record<string, any>

  projectContextMenuEl?: EventTarget
  entityContextMenuEl?: EventTarget
  groupContextMenuEl?: EventTarget
  flowContextMenuEl?: EventTarget
  flowPricingContextMenuEl?: EventTarget
  flowPricingYearsMenuEl?: EventTarget
  flowGrowthContextMenuEl?: EventTarget
  breadcrumbProjectsContextMenuEl?: EventTarget
  breadcrumbEntitiesContextMenuEl?: EventTarget
  seasonalityOptionsContextMenuShownEl?: EventTarget
  projectTemplateContextMenuShownEl?: EventTarget
  memberContextMenuEl?: EventTarget

  isProjectContextMenuShown = false
  isEntityContextMenuShown = false
  isGroupContextMenuShown = false
  isFlowContextMenuShown = false
  isFlowPricingContextMenuShown = false
  isFlowPricingYearsMenuShown = false
  isFlowGrowthContextMenuShown = false
  isBreadcrumbProjectsContextMenuShown = false
  isBreadcrumbEntitiesContextMenuShown = false
  isSeasonalityOptionsContextMenuShown = false
  isProjectTemplateContextMenuShown = false
  isMemberContextMenuShown = false

  isCreateTemplateProjectDialogShown = false
  isAutofillPricingDialogShown = false
  isAutofillGrowthDialogShown = false
  isDuplicateFlowDialogShown = false
  isSecurityProtectionDialogShown = false

  isMobileDrawerOpen = false

  isGlobalSidebarTemporary = true
  isGlobalSidebarCollapsed = Cookies.get(GLOBAL_SIDEBAR_COOKIE_KEY) !== COOKIE_ENABLED

  constructor() {
    makeObservable(this, {
      selected: observable,
      projectContextMenuEl: observable,
      entityContextMenuEl: observable,
      groupContextMenuEl: observable,
      flowContextMenuEl: observable,
      flowPricingContextMenuEl: observable,
      flowPricingYearsMenuEl: observable,
      flowGrowthContextMenuEl: observable,
      breadcrumbProjectsContextMenuEl: observable,
      breadcrumbEntitiesContextMenuEl: observable,
      seasonalityOptionsContextMenuShownEl: observable,
      projectTemplateContextMenuShownEl: observable,
      memberContextMenuEl: observable,
      isProjectContextMenuShown: observable,
      isEntityContextMenuShown: observable,
      isGroupContextMenuShown: observable,
      isFlowContextMenuShown: observable,
      isFlowPricingContextMenuShown: observable,
      isFlowPricingYearsMenuShown: observable,
      isFlowGrowthContextMenuShown: observable,
      isBreadcrumbProjectsContextMenuShown: observable,
      isBreadcrumbEntitiesContextMenuShown: observable,
      isSeasonalityOptionsContextMenuShown: observable,
      isProjectTemplateContextMenuShown: observable,
      isMemberContextMenuShown: observable,
      isCreateTemplateProjectDialogShown: observable,
      isAutofillPricingDialogShown: observable,
      isAutofillGrowthDialogShown: observable,
      isDuplicateFlowDialogShown: observable,
      isSecurityProtectionDialogShown: observable,
      isMobileDrawerOpen: observable,
      isGlobalSidebarTemporary: observable,
      isGlobalSidebarCollapsed: observable,
      selectedName: computed,
      setSelected: action,
      toggleContextMenus: action,
      toggleProjectContextMenu: action,
      toggleEntityContextMenu: action,
      toggleGroupContextMenu: action,
      toggleFlowContextMenu: action,
      toggleFlowPricingContextMenu: action,
      toggleFlowPricingYearsMenu: action,
      toggleFlowGrowthContextMenu: action,
      toggleBreadcrumbProjectsContextMenu: action,
      toggleBreadcrumbEntitiesContextMenu: action,
      toggleSeasonalityOptionsContextMenu: action,
      toggleProjectTemplateContextMenu: action,
      toggleMemberContextMenu: action,
      toggleCreateProjectTemplateDialog: action,
      toggleAutofillPricingDialog: action,
      toggleAutofillGrowthDialog: action,
      toggleDuplicateFlowDialog: action,
      toggleSecurityProtectionDialog: action,
      toggleMobileDrawer: action,
      toggleGlobalSidebarCollapsed: action,
      toggleGlobalSidebarTemporary: action,
      showProjects: action,
      showEntity: action,
    })
  }

  get selectedName() {
    return this.selected && this.selected.name
  }

  setSelected = (item: Record<string, any>) => {
    this.selected = item
  }

  toggleContextMenus = () => {
    this.isProjectContextMenuShown = false
    this.isEntityContextMenuShown = false
    this.isGroupContextMenuShown = false
    this.isFlowContextMenuShown = false
    this.isFlowPricingContextMenuShown = false
    this.isBreadcrumbProjectsContextMenuShown = false
    this.isBreadcrumbEntitiesContextMenuShown = false
    this.isSeasonalityOptionsContextMenuShown = false
    this.isProjectTemplateContextMenuShown = false
  }

  toggleProjectContextMenu = (el?: EventTarget) => {
    const state = this.isProjectContextMenuShown
    this.toggleContextMenus()
    this.isProjectContextMenuShown = !state
    this.projectContextMenuEl = el
  }

  toggleEntityContextMenu = (el?: EventTarget) => {
    const state = this.isEntityContextMenuShown
    this.toggleContextMenus()
    this.isEntityContextMenuShown = !state
    this.entityContextMenuEl = el
  }

  toggleGroupContextMenu = (el?: EventTarget) => {
    const state = this.isGroupContextMenuShown
    this.toggleContextMenus()
    this.isGroupContextMenuShown = !state
    this.groupContextMenuEl = el
  }

  toggleFlowContextMenu = (el?: EventTarget) => {
    const state = this.isFlowContextMenuShown
    this.toggleContextMenus()
    this.isFlowContextMenuShown = !state
    this.flowContextMenuEl = el
  }

  toggleFlowPricingContextMenu = (el?: EventTarget) => {
    const state = this.isFlowPricingContextMenuShown
    this.toggleContextMenus()
    this.isFlowPricingContextMenuShown = !state
    this.flowPricingContextMenuEl = el
  }

  toggleFlowPricingYearsMenu = (el?: EventTarget) => {
    const state = this.isFlowPricingYearsMenuShown
    this.toggleContextMenus()
    this.isFlowPricingYearsMenuShown = !state
    this.flowPricingYearsMenuEl = el
  }

  toggleFlowGrowthContextMenu = (el?: EventTarget) => {
    const state = this.isFlowGrowthContextMenuShown
    this.toggleContextMenus()
    this.isFlowGrowthContextMenuShown = !state
    this.flowGrowthContextMenuEl = el
  }

  toggleBreadcrumbProjectsContextMenu = (el?: EventTarget) => {
    const state = this.isBreadcrumbProjectsContextMenuShown
    this.toggleContextMenus()
    this.isBreadcrumbProjectsContextMenuShown = !state
    this.breadcrumbProjectsContextMenuEl = el
  }

  toggleBreadcrumbEntitiesContextMenu = (el?: EventTarget) => {
    const state = this.isBreadcrumbEntitiesContextMenuShown
    this.toggleContextMenus()
    this.isBreadcrumbEntitiesContextMenuShown = !state
    this.breadcrumbEntitiesContextMenuEl = el
  }

  toggleSeasonalityOptionsContextMenu = (el?: EventTarget) => {
    const state = this.isSeasonalityOptionsContextMenuShown
    this.toggleContextMenus()
    this.isSeasonalityOptionsContextMenuShown = !state
    this.seasonalityOptionsContextMenuShownEl = el
  }

  toggleProjectTemplateContextMenu = (el?: EventTarget) => {
    const state = this.isProjectTemplateContextMenuShown
    this.toggleContextMenus()
    this.isProjectTemplateContextMenuShown = !state
    this.projectTemplateContextMenuShownEl = el
  }

  toggleMemberContextMenu = (el?: EventTarget) => {
    const state = this.isMemberContextMenuShown
    this.toggleContextMenus()
    this.isMemberContextMenuShown = !state
    this.memberContextMenuEl = el
  }

  toggleCreateProjectTemplateDialog = () => {
    this.toggleContextMenus()
    this.isCreateTemplateProjectDialogShown = !this.isCreateTemplateProjectDialogShown
  }

  toggleAutofillPricingDialog = () => {
    this.toggleContextMenus()
    this.isAutofillPricingDialogShown = !this.isAutofillPricingDialogShown
  }

  toggleAutofillGrowthDialog = () => {
    this.toggleContextMenus()
    this.isAutofillGrowthDialogShown = !this.isAutofillGrowthDialogShown
  }

  toggleDuplicateFlowDialog = () => {
    this.toggleContextMenus()
    this.isDuplicateFlowDialogShown = !this.isDuplicateFlowDialogShown
  }

  toggleSecurityProtectionDialog = () => {
    this.toggleContextMenus()
    this.isSecurityProtectionDialogShown = !this.isSecurityProtectionDialogShown
  }

  toggleMobileDrawer = () => {
    this.isMobileDrawerOpen = !this.isMobileDrawerOpen
  }

  toggleGlobalSidebarCollapsed = () => {
    this.isGlobalSidebarCollapsed = !this.isGlobalSidebarCollapsed
    const cookieUrl = `${import.meta.env.VITE_PUBLIC_URL.replace('{subdomain}', '')}`
    const cookieDomain = new URL(cookieUrl).hostname
    Cookies.set(
      GLOBAL_SIDEBAR_COOKIE_KEY,
      this.isGlobalSidebarCollapsed ? COOKIE_DISABLED : COOKIE_ENABLED,
      { path: '/', domain: cookieDomain },
    )
  }

  toggleGlobalSidebarTemporary = () => {
    this.isGlobalSidebarTemporary = !this.isGlobalSidebarTemporary
  }

  showProjects = () => {}

  showEntity = () => {}

  hideLoadingMask() {
    // const el = document.getElementById('ipl-progress-indicator')
    const el = document.getElementsByClassName('preloader')[0]
    if (el) {
      // fade out
      el.classList.add('fade')
      setTimeout(() => {
        // remove from DOM
        el.parentNode && el.parentNode.removeChild(el)
      }, 500)
    }
  }
}
