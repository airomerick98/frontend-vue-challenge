<script setup lang="ts">

import BaseButton from "~/components/BaseButton.vue"
import BaseTextField from "~/components/Textfield/base/BaseTextField.vue"

const {
  email,
  password,
  remember,
  errors,
  isSubmitting,
  onSubmit,
} = useLoginFormController()

const goToRegister = () => navigateTo('/register')
</script>

<template>

<div
  class="
    w-full
    max-w-[420px]
    px-6
  "
>

  <!-- Title -->

  <h2
    class="
      text-2xl
      font-semibold
      text-gray-900
      mb-6
      text-center
    "
  >
    Inicia sesión
  </h2>

  <form novalidate @submit.prevent="onSubmit">
    <div class="mb-4">
      <BaseTextField
        v-model="email"
        label="Correo electrónico"
        type="email"
        placeholder="nombre@correo.com"
        :error="errors.email"
      />
    </div>

    <div class="mb-4">
      <BaseTextField
        v-model="password"
        label="Contraseña"
        type="password"
        placeholder="Ingresa tu contraseña"
        :error="errors.password"
      />
    </div>

  <!-- Remember + Forgot -->

  <div
    class="
      flex
      items-center
      justify-between
      mb-6
      text-sm
    "
  >

    <!-- Checkbox -->

    <label
      class="
        flex
        items-center
        gap-2
        text-gray-600
        cursor-pointer
      "
    >

      <input
        type="checkbox"
        v-model="remember"
        class="
          w-4
          h-4
          border-gray-300
          rounded
        "
      />

      Recordarme

    </label>

    <!-- Forgot -->

    <a
      href="#"
      class="
        text-gray-500
        hover:text-gray-700
      "
    >
      ¿Olvidaste tu contraseña?
    </a>

  </div>

    <p
      v-if="errors.general"
      class="mb-4 text-sm font-medium text-red-600"
    >
      {{ errors.general }}
    </p>

    <BaseButton
      bgColor="#00E3C2"
      textColor="#060F26"
      label="Inicia sesión"
      type="submit"
      :disabled="isSubmitting"
      :loading="isSubmitting"
      class="mb-6"
    />
  </form>

  <p
    class="
      text-center
      text-sm
      text-gray-500
    "
  >

    ¿No tienes cuenta?
  
    <button
    @click="goToRegister"
      class="
        text-emerald-500
        font-medium
        hover:underline
      "
    >
      Regístrate aquí
    </button>

  </p>

</div>

</template>
