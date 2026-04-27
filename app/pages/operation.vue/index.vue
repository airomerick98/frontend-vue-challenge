<script setup lang="ts">
import { computed } from 'vue'
import SectionOperation from '~/components/operation/SectionOperation.vue';
import SectionValidateOperation from '~/components/operation/SectionValidateOperation.vue';
import SectionConstancia from '~/components/operation/SectionConstancia.vue';
import SectionEnvio from '~/components/operation/SectionEnvio.vue';

definePageMeta({
  layout: 'operation',
})
const route = useRoute()
const view = computed(() => String(route.query.view || 'operation'))
</script>

<template>
  <SectionValidateOperation v-if="view === 'validate'" />
  <SectionConstancia v-else-if="view === 'constancia'" />
  <SectionEnvio v-else-if="view === 'envio'" />
  <SectionOperation v-else />
</template>
