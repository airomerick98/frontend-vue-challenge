export const useHomeLayoutStore = defineStore('homeLayout', {
    state: () => ({
      isSidebarCollapsed: false,
      isMobileSidebarOpen: false,
    }),
  
    actions: {
      toggleSidebar() {
        this.isSidebarCollapsed = !this.isSidebarCollapsed
      },
  
      openMobileSidebar() {
        this.isMobileSidebarOpen = true
      },
  
      closeMobileSidebar() {
        this.isMobileSidebarOpen = false
      },
  
      toggleMobileSidebar() {
        this.isMobileSidebarOpen = !this.isMobileSidebarOpen
      },
    },
  })