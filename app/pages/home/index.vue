<script setup lang="ts">
import SectionConvert from '~/components/operation/SectionConvert.vue';

definePageMeta({
  layout: 'home',
})

useHead({
  title: 'Inicio — Kambista',
})
</script>

<template>
    <section class="mx-auto flex w-full max-w-[720px] flex-col items-center">
        <SectionConvert />
    </section>
</template>