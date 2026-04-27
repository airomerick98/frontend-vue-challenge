<script setup lang="ts">
const emit = defineEmits<{
  'toggle-sidebar': []
}>()

const onLogout = () => navigateTo('/auth')
</script>

<template>
  <header class="border-b border-[#d9d9d9] bg-[#f5f6fb]">
    <div class="flex h-[104px] items-center justify-between gap-6 px-6 xl:px-10">
      <div class="flex items-center gap-5">
        <button
          type="button"
          class="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#eeeeee] text-[#071127] transition hover:bg-[#e2e2e2]"
          aria-label="Mostrar u ocultar menú"
          @click="emit('toggle-sidebar')"
        >
          <svg
            class="h-7 w-7"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            aria-hidden="true"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="3"
              d="M15 18l-6-6 6-6"
            />
          </svg>
        </button>

        <h1 class="text-[30px] font-extrabold leading-none text-[#071127] xl:text-[42px]">
          Inicio
        </h1>
      </div>

      <p class="hidden text-left text-[18px] font-medium leading-tight text-[#071127] lg:block">
        Horario: Lunes a viernes 9:00 am a 7:00 pm
        <br />
        Sábados de 09:00 am a 2:00 pm
      </p>

      <div class="flex items-center gap-10">
        <p class="hidden text-[18px] font-medium text-[#666666] md:block">
          Tienes
          <span class="font-extrabold text-[#071127]">
            2500
          </span>
          Koinks 🪙
        </p>

        <button
          type="button"
          class="flex items-center gap-4 text-[#666666]"
        >
          <span class="flex h-12 w-12 items-center justify-center rounded border-2 border-[#071127] text-[#071127]">
            <svg
              class="h-8 w-8"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              aria-hidden="true"
            >
              <circle cx="12" cy="8" r="3.2" stroke-width="1.8" />
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="1.8"
                d="M5.5 20a6.5 6.5 0 0113 0"
              />
            </svg>
          </span>

          <span class="text-[20px] font-bold uppercase tracking-wide">
            MARIA
          </span>

          <svg
            class="h-6 w-6"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            aria-hidden="true"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="3"
              d="M6 9l6 6 6-6"
            />
          </svg>
        </button>
      </div>
    </div>
  </header>
</template>