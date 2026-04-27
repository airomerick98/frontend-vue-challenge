<script setup lang="ts">
import Header from '~/components/general/Header.vue';
import RegisterForm from '~/components/register/RegisterForm.vue';

definePageMeta({
  layout: 'register',
})


useHead({
  title: 'Regístrate — Kambista',
})
</script>


<template>
    <section class="flex w-full justify-center">
        <RegisterForm />
    </section>
</template>