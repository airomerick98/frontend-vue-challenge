<script setup lang="ts">
import HeaderInLogin from '~/components/general/HeaderInLogin.vue'
import Sidebar from '~/components/general/Sidebar.vue'

const {
  isSidebarCollapsed,
  isMobileSidebarOpen,
  toggleSidebar,
  closeMobileSidebar,
} = useHomeLayoutController()
</script>

<template>
  <div class="min-h-screen bg-[#f5f6fb]">
    <div class="flex min-h-screen">
      <aside
        class="hidden shrink-0 bg-white transition-all duration-300 lg:block"
        :class="isSidebarCollapsed ? 'w-0 overflow-hidden' : 'w-[320px]'"
      >
        <Sidebar />
      </aside>

      <Transition name="fade">
        <div
          v-if="isMobileSidebarOpen"
          class="fixed inset-0 z-40 bg-black/40 lg:hidden"
          @click="closeMobileSidebar"
        />
      </Transition>

      <Transition name="slide">
        <aside
          v-if="isMobileSidebarOpen"
          class="fixed inset-y-0 left-0 z-50 w-[320px] bg-white lg:hidden"
        >
          <Sidebar @close="closeMobileSidebar" />
        </aside>
      </Transition>

      <div class="flex min-w-0 flex-1 flex-col">
        <HeaderInLogin @toggle-sidebar="toggleSidebar" />

        <main class="flex-1 px-4 py-6 sm:px-6 lg:px-8">
          <slot />
        </main>
      </div>
    </div>
  </div>
</template>

<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.2s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

.slide-enter-active,
.slide-leave-active {
  transition: transform 0.2s ease;
}

.slide-enter-from,
.slide-leave-to {
  transform: translateX(-100%);
}
</style>