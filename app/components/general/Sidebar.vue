<script setup lang="ts">
const route = useRoute()

const emit = defineEmits<{
  close: []
}>()

type NavItem = {
  label: string
  to: string
  badge?: string
  icon: string
}

const navItems: NavItem[] = [
  {
    label: 'Inicio',
    to: '/home',
    icon: 'home',
  },
  {
    label: 'Historial de operaciones',
    to: '/operations',
    icon: 'history',
  },
  {
    label: 'Cuentas bancarias',
    to: '/bank-accounts',
    icon: 'cards',
  },
  {
    label: 'Regala y gana',
    to: '/referrals',
    icon: 'gift',
  },
  {
    label: 'Kambista beneficios',
    to: '/benefits',
    icon: 'benefits',
  },
  {
    label: 'Alertas de tipo de cambio',
    to: '/exchange-alerts',
    icon: 'alerts',
  },
  {
    label: 'Kambi Koinks',
    to: '/koinks',
    icon: 'koinks',
    badge: 'NUEVO',
  },
  {
    label: 'Ayuda',
    to: '/help',
    icon: 'help',
  },
]

const isActive = (path: string) => {
  return route.path === path
}
</script>

<template>
  <aside class="flex h-full min-h-screen w-full flex-col bg-white">
    <div class="flex h-[116px] items-center justify-center px-6">
      <NuxtLink to="/home" class="inline-flex items-center">
        <img
          src="/images/logo-secundary.svg"
          alt="Kambista"
          class="h-[52px] w-auto"
        />
      </NuxtLink>

      <button
        type="button"
        class="absolute right-4 top-4 inline-flex h-9 w-9 items-center justify-center rounded-md border border-[#d8dde8] text-[#071127] lg:hidden"
        aria-label="Cerrar menú"
        @click="emit('close')"
      >
        <svg
          class="h-5 w-5"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          aria-hidden="true"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="2"
            d="M6 18 18 6M6 6l12 12"
          />
        </svg>
      </button>
    </div>

    <nav class="flex-1 space-y-3 px-0 py-0" aria-label="Navegación principal">
      <NuxtLink
        v-for="item in navItems"
        :key="item.to"
        :to="item.to"
        class="group flex h-[58px] items-center gap-5 px-9 text-[18px] font-medium tracking-wide transition-colors"
        :class="[
          isActive(item.to)
            ? 'bg-[#f0f1f8] text-[#071127]'
            : 'text-[#071127] hover:bg-[#f0f1f8]',
        ]"
        @click="emit('close')"
      >
        <span class="inline-flex h-9 w-9 shrink-0 items-center justify-center text-[#071127]">
          <svg
            v-if="item.icon === 'home'"
            class="h-8 w-8"
            viewBox="0 0 32 32"
            fill="none"
            stroke="currentColor"
          >
            <circle cx="16" cy="16" r="10" stroke-width="2" />
            <path d="M16 8V5M16 27v-3M8 16H5M27 16h-3" stroke-width="2" stroke-linecap="round" />
            <path d="M16 11v5l4 3" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
            <path d="M10 7l-2-2M22 7l2-2M10 25l-2 2M22 25l2 2" stroke-width="2" stroke-linecap="round" />
          </svg>

          <svg
            v-else-if="item.icon === 'history'"
            class="h-8 w-8"
            viewBox="0 0 32 32"
            fill="none"
            stroke="currentColor"
          >
            <path d="M8 4h12l6 6v18H8V4Z" stroke-width="2" stroke-linejoin="round" />
            <path d="M20 4v6h6" stroke-width="2" stroke-linejoin="round" />
            <path d="M12 15h8M12 20h5" stroke-width="2" stroke-linecap="round" />
            <circle cx="23" cy="23" r="5" fill="white" stroke-width="2" />
            <path d="M23 20v3l2 1.5" stroke-width="2" stroke-linecap="round" />
          </svg>

          <svg
            v-else-if="item.icon === 'cards'"
            class="h-8 w-8"
            viewBox="0 0 32 32"
            fill="none"
            stroke="currentColor"
          >
            <rect x="5" y="9" width="22" height="15" rx="2" stroke-width="2" />
            <path d="M5 13h22M9 19h6M21 20h3" stroke-width="2" stroke-linecap="round" />
          </svg>

          <svg
            v-else-if="item.icon === 'gift'"
            class="h-8 w-8"
            viewBox="0 0 32 32"
            fill="none"
            stroke="currentColor"
          >
            <path d="M7 10h18v15H7V10Z" stroke-width="2" stroke-linejoin="round" />
            <path d="M7 15h18M16 10v15" stroke-width="2" />
            <path d="M13 10c-3-1-4-5-1-5 2 0 4 5 4 5s2-5 4-5c3 0 2 4-1 5" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
          </svg>

          <svg
            v-else-if="item.icon === 'benefits'"
            class="h-8 w-8"
            viewBox="0 0 32 32"
            fill="none"
            stroke="currentColor"
          >
            <path d="M7 15 16 6l9 9v11H7V15Z" stroke-width="2" stroke-linejoin="round" />
            <path d="M13 21l6-6M13 15h.01M19 21h.01" stroke-width="2.5" stroke-linecap="round" />
            <path d="M22 10l3-1 2 10-2 6" stroke="#10d3c3" stroke-width="3" stroke-linecap="round" />
          </svg>

          <svg
            v-else-if="item.icon === 'alerts'"
            class="h-8 w-8"
            viewBox="0 0 32 32"
            fill="none"
            stroke="currentColor"
          >
            <path d="M7 24 12 8l5 16 4-12 4-4" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
            <circle cx="17" cy="20" r="2" fill="currentColor" />
          </svg>

          <svg
            v-else-if="item.icon === 'koinks'"
            class="h-8 w-8"
            viewBox="0 0 32 32"
            fill="none"
            stroke="currentColor"
          >
            <circle cx="16" cy="16" r="12" stroke-width="2" />
            <circle cx="12" cy="15" r="2" stroke-width="2" />
            <circle cx="20" cy="15" r="2" stroke-width="2" />
            <path d="M11 21c2 2 8 2 10 0" stroke-width="2" stroke-linecap="round" />
            <path d="M8 9c2-3 5-4 8-4s6 1 8 4" stroke-width="2" stroke-linecap="round" />
          </svg>

          <svg
            v-else
            class="h-8 w-8"
            viewBox="0 0 32 32"
            fill="none"
            stroke="currentColor"
          >
            <circle cx="16" cy="16" r="12" stroke-width="2" />
            <path d="M13 12a3.5 3.5 0 1 1 5.5 2.9c-1.3.9-2.5 1.8-2.5 4.1" stroke-width="2" stroke-linecap="round" />
            <path d="M16 24h.01" stroke-width="3" stroke-linecap="round" />
          </svg>
        </span>

        <span class="truncate">
          {{ item.label }}
        </span>

        <span
          v-if="item.badge"
          class="ml-1 rounded-full bg-[#071127] px-3 py-1 text-[12px] font-extrabold leading-none text-white"
        >
          {{ item.badge }}
        </span>
      </NuxtLink>
    </nav>
  </aside>
</template>