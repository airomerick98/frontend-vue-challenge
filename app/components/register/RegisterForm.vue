<script setup lang="ts">
import BaseAlert from '../BaseAlert.vue';
import BaseButton from '../BaseButton.vue';
import BaseCheckbox from '../BaseCheckbox.vue';
import BaseSelectField from '../BaseSelectField.vue';
import BaseTextField from '../Textfield/base/BaseTextField.vue';
import RegisterSuccess from './RegisterSuccess.vue';

const {
  fullName,
  documentType,
  documentNumber,
  phone,
  birthDate,
  bankAccountNumber,
  acceptedTerms,
  acceptedPersonalDataPolicy,
  documentOptions,
  status,
  errors,
  isSubmitting,
  onSubmit,
  startOver,
} = useRegisterFormController()
</script>

<template>
    <div
    class="w-full max-w-[520px] rounded-2xl border border-slate-100 bg-white px-8 py-8 shadow-[0_6px_24px_rgba(15,23,42,0.06)] sm:px-9"
  >
    <template v-if="status === 'success'">
      <RegisterSuccess
        :full-name="fullName"
        @continue="navigateTo('/home')"
      />
    </template>

    <template v-else>
      <h1 class="text-center text-2xl font-bold leading-none tracking-tight text-slate-900 sm:text-3xl">
        Completa tus datos
      </h1>

      <form class="mt-7 space-y-4" novalidate @submit.prevent="onSubmit">
        <BaseTextField
          v-model="fullName"
          label="Nombres Completos"
          type="text"
          placeholder="Escribe tus nombres y apellidos"
          :error="errors.fullName"
        />

        <BaseSelectField
          v-model="documentType"
          label="Documento"
          :options="documentOptions"
          :error="errors.documentType"
        />

        <BaseTextField
          v-model="documentNumber"
          label="N de documento"
          type="number"
          placeholder="Ingresa tu documento"
          :error="errors.documentNumber"
        />

        <BaseAlert
          text="Tu documento de identidad debe coincidir con tus datos personales para evitar inconvenientes al momento de hacer tu primera operación"
          type="primary"
        />

        <BaseTextField
          v-model="phone"
          label="Celular"
          type="number"
          placeholder="Ingresa tu celular"
          :error="errors.phone"
        />

        <BaseTextField
          v-model="birthDate"
          label="Fecha de nacimiento"
          type="date"
          :error="errors.birthDate"
        />

        <BaseTextField
          v-model="bankAccountNumber"
          label="Número de cuenta bancaria"
          type="text"
          placeholder="Ingresa tu número de cuenta"
          :error="errors.bankAccountNumber"
        />

        <BaseCheckbox
          id="terms"
          v-model="acceptedTerms"
          text="He leído y acepto los"
          :link-text="{
            text: 'Términos y condiciones.',
          }"
          :error="errors.acceptedTerms"
        />

        <BaseCheckbox
          id="personal-data"
          v-model="acceptedPersonalDataPolicy"
          text="Acepto de manera expresa e informada la"
          :link-text="{
            text: 'Política de Tratamiento de datos personales de Kambista',
          }"
          :error="errors.acceptedPersonalDataPolicy"
        />

        <BaseAlert
          v-if="errors.general"
          :text="errors.general"
          type="error"
        />

        <BaseButton
          label="Continuar"
          type="submit"
          bgColor="#00E3C2"
          textColor="#060F26" 
          :disabled="isSubmitting"
          :loading="isSubmitting"
        />
      </form>
    </template>
  </div>
</template>
