import { storeToRefs } from 'pinia'

export const useHomeLayoutController = () => {
  const homeLayoutStore = useHomeLayoutStore()

  const {
    isSidebarCollapsed,
    isMobileSidebarOpen,
  } = storeToRefs(homeLayoutStore)

  const toggleSidebar = () => {
    homeLayoutStore.toggleSidebar()
  }

  const openMobileSidebar = () => {
    homeLayoutStore.openMobileSidebar()
  }

  const closeMobileSidebar = () => {
    homeLayoutStore.closeMobileSidebar()
  }

  const toggleMobileSidebar = () => {
    homeLayoutStore.toggleMobileSidebar()
  }

  return {
    isSidebarCollapsed,
    isMobileSidebarOpen,
    toggleSidebar,
    openMobileSidebar,
    closeMobileSidebar,
    toggleMobileSidebar,
  }
}