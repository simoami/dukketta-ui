import { observable, action, computed } from 'mobx'
import Cookies from 'js-cookie'

const GLOBAL_SIDEBAR_COOKIE_KEY = 'sidebarExpanded'
const COOKIE_ENABLED = '1'
const COOKIE_DISABLED = '0'

export default class ViewStore {
  @observable selected = null;

  @observable projectContextMenuEl = null;
  @observable entityContextMenuEl = null;
  @observable groupContextMenuEl = null;
  @observable flowContextMenuEl = null;
  @observable flowPricingContextMenuEl = null;
  @observable flowPricingYearsMenuEl = null;
  @observable flowGrowthContextMenuEl = null;
  @observable breadcrumbProjectsContextMenuEl = null;
  @observable breadcrumbEntitiesContextMenuEl = null;
  @observable seasonalityOptionsContextMenuShownEl = null;
  @observable projectTemplateContextMenuShownEl = null;
  @observable memberContextMenuEl = null;

  @observable isProjectContextMenuShown = false;
  @observable isEntityContextMenuShown = false;
  @observable isGroupContextMenuShown = false;
  @observable isFlowContextMenuShown = false;
  @observable isFlowPricingContextMenuShown = false;
  @observable isFlowPricingYearsMenuShown = false;
  @observable isFlowGrowthContextMenuShown = false;
  @observable isBreadcrumbProjectsContextMenuShown = false;
  @observable isBreadcrumbEntitiesContextMenuShown = false;
  @observable isSeasonalityOptionsContextMenuShown = false;
  @observable isProjectTemplateContextMenuShown = false;
  @observable isMemberContextMenuShown = false;

  @observable isCreateTemplateProjectDialogShown = false;
  @observable isAutofillPricingDialogShown = false;
  @observable isAutofillGrowthDialogShown = false;
  @observable isDuplicateFlowDialogShown = false;
  @observable isSecurityProtectionDialogShown = false;
  @observable isEditProjectMembersDialogShown = false;

  @observable isMobileDrawerOpen = false;

  @observable isGlobalSidebarTemporary = true;
  @observable isGlobalSidebarCollapsed = Cookies.get(GLOBAL_SIDEBAR_COOKIE_KEY) !== COOKIE_ENABLED;

  @computed get selectedName() {
    return this.selected && this.selected.name
  }

  @action
  setSelected = (item) => {
    this.selected = item
  };

  @action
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
  };

  @action toggleProjectContextMenu = (el) => {
    const state = this.isProjectContextMenuShown
    this.toggleContextMenus()
    this.isProjectContextMenuShown = !state
    this.projectContextMenuEl = el
  };

  @action toggleEntityContextMenu = (el) => {
    const state = this.isEntityContextMenuShown
    this.toggleContextMenus()
    this.isEntityContextMenuShown = !state
    this.entityContextMenuEl = el
  };

  @action toggleGroupContextMenu = (el) => {
    const state = this.isGroupContextMenuShown
    this.toggleContextMenus()
    this.isGroupContextMenuShown = !state
    this.groupContextMenuEl = el
  };

  @action toggleFlowContextMenu = (el) => {
    const state = this.isFlowContextMenuShown
    this.toggleContextMenus()
    this.isFlowContextMenuShown = !state
    this.flowContextMenuEl = el
  };

  @action toggleFlowPricingContextMenu = (el) => {
    const state = this.isFlowPricingContextMenuShown
    this.toggleContextMenus()
    this.isFlowPricingContextMenuShown = !state
    this.flowPricingContextMenuEl = el
  };

  @action toggleFlowPricingYearsMenu = (el) => {
    const state = this.isFlowPricingYearsMenuShown
    this.toggleContextMenus()
    this.isFlowPricingYearsMenuShown = !state
    this.flowPricingYearsMenuEl = el
  };

  @action toggleFlowGrowthContextMenu = (el) => {
    const state = this.isFlowGrowthContextMenuShown
    this.toggleContextMenus()
    this.isFlowGrowthContextMenuShown = !state
    this.flowGrowthContextMenuEl = el
  };

  @action toggleBreadcrumbProjectsContextMenu = (el) => {
    const state = this.isBreadcrumbProjectsContextMenuShown
    this.toggleContextMenus()
    this.isBreadcrumbProjectsContextMenuShown = !state
    this.breadcrumbProjectsContextMenuEl = el
  };

  @action toggleBreadcrumbEntitiesContextMenu = (el) => {
    const state = this.isBreadcrumbEntitiesContextMenuShown
    this.toggleContextMenus()
    this.isBreadcrumbEntitiesContextMenuShown = !state
    this.breadcrumbEntitiesContextMenuEl = el
  };

  @action toggleSeasonalityOptionsContextMenu = (el) => {
    const state = this.isSeasonalityOptionsContextMenuShown
    this.toggleContextMenus()
    this.isSeasonalityOptionsContextMenuShown = !state
    this.seasonalityOptionsContextMenuShownEl = el
  };

  @action toggleProjectTemplateContextMenu = (el) => {
    const state = this.isProjectTemplateContextMenuShown
    this.toggleContextMenus()
    this.isProjectTemplateContextMenuShown = !state
    this.projectTemplateContextMenuShownEl = el
  };

  @action toggleMemberContextMenu = (el) => {
    const state = this.isMemberContextMenuShown
    this.toggleContextMenus()
    this.isMemberContextMenuShown = !state
    this.memberContextMenuEl = el
  };

  @action toggleCreateProjectTemplateDialog = () => {
    this.toggleContextMenus()
    this.isCreateTemplateProjectDialogShown = !this.isCreateTemplateProjectDialogShown
  };

  @action toggleAutofillPricingDialog = () => {
    this.toggleContextMenus()
    this.isAutofillPricingDialogShown = !this.isAutofillPricingDialogShown
  };

  @action toggleAutofillGrowthDialog = () => {
    this.toggleContextMenus()
    this.isAutofillGrowthDialogShown = !this.isAutofillGrowthDialogShown
  };

  @action toggleDuplicateFlowDialog = () => {
    this.toggleContextMenus()
    this.isDuplicateFlowDialogShown = !this.isDuplicateFlowDialogShown
  };

  @action toggleSecurityProtectionDialog = () => {
    this.toggleContextMenus()
    this.isSecurityProtectionDialogShown = !this.isSecurityProtectionDialogShown
  };

  @action toggleEditProjectMembersDialog = () => {
    this.toggleContextMenus()
    this.isEditProjectMembersDialogShown = !this.isEditProjectMembersDialogShown
  };

  @action toggleMobileDrawer = () => {
    this.isMobileDrawerOpen = !this.isMobileDrawerOpen
  };

  @action toggleGlobalSidebarCollapsed = () => {
    this.isGlobalSidebarCollapsed = !this.isGlobalSidebarCollapsed
    const cookieUrl = `${__CONFIG__.publicUrl.replace('{subdomain}', '')}`
    const cookieDomain = new URL(cookieUrl).hostname
    Cookies.set(GLOBAL_SIDEBAR_COOKIE_KEY, this.isGlobalSidebarCollapsed ? COOKIE_DISABLED : COOKIE_ENABLED, { path: '/', domain: cookieDomain })
  };

  @action toggleGlobalSidebarTemporary = () => {
    this.isGlobalSidebarTemporary = !this.isGlobalSidebarTemporary
  };

  @action
  showProjects = () => {
  };

  @action
  showEntity = () => {
  };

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
