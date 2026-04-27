<script setup lang="ts">
import { computed } from 'vue';
import BaseAlert from '../BaseAlert.vue';
import BaseButton from '../BaseButton.vue';
import BaseCheckbox from '../BaseCheckbox.vue';
import BaseSelectField from '../BaseSelectField.vue';
import BaseTextField from '../Textfield/base/BaseTextField.vue';
import ButtonCurrency from './ButtonCurrency.vue';
import SelectBank from '../Select/SelectBank.vue';

const {
  isAddAccountModalOpen,
  closeAddAccountModal,
  resetAddAccountForm,
  saveNewBankAccount,
  setBankAccountCurrency,

  addAccountType,
  addAccountBank,
  addAccountNumber,
  addAccountAlias,
  addAccountAcceptedOwner,

  bankAccountCurrency,
} = useOperationFormController()

const currency = computed({
  get: () => bankAccountCurrency.value,
  set: (value) => setBankAccountCurrency(value),
})

const modalTitle = computed(() =>
  currency.value === 'USD'
    ? 'Agregar cuenta - Dólares'
    : 'Agregar cuenta - Soles'
);

const typeAccount = [
    {
        label: 'Ahorro',
        value: 1,
    },
    {
        label: 'Crédito',
        value: '2',
    },
]

const close = () => {
  closeAddAccountModal()
  resetAddAccountForm()
}

const submit = () => {
  if (!addAccountAcceptedOwner.value) return
  if (!addAccountType.value) return
  if (!addAccountBank.value) return
  if (!addAccountNumber.value.trim()) return
  if (!addAccountAlias.value.trim()) return

  saveNewBankAccount({
    alias: addAccountAlias.value.trim(),
    accountNumber: addAccountNumber.value.trim(),
    currency: currency.value,
    bank: addAccountBank.value,
    accountType: addAccountType.value,
  })
}
</script>

<template>
  <Teleport to="body">
    <div
      v-if="isAddAccountModalOpen"
      class="fixed inset-0 z-[75] flex items-center justify-center bg-black/55 px-4 py-8"
      role="dialog"
      aria-modal="true"
      aria-label="Agregar cuenta"
    >
      <div
        class="absolute inset-0"
        aria-hidden="true"
        @click="close"
      />

      <section class="relative z-10 w-full max-w-[980px] overflow-hidden rounded-xl bg-white shadow-xl">
        <header class="relative border-b border-[#e6e8ee] px-10 py-6">
          <h2 class="text-center text-[26px] font-bold leading-none text-[#0a1325]">
            {{ modalTitle }}
          </h2>

          <button
            type="button"
            class="absolute right-8 top-1/2 -translate-y-1/2 text-[28px] font-semibold leading-none text-[#0a1325] hover:opacity-70"
            aria-label="Cerrar"
            @click="close"
          >
            ×
          </button>
        </header>

        <div class="px-10 py-10">
          <p class="max-w-[560px] text-[22px] font-medium leading-snug text-[#0a1325]">
            La cuenta que registres <span class="font-bold">debe estar a tu nombre</span>
            (titular de este perfil en Kambista)
          </p>

          <div class="mt-10 grid grid-cols-1 gap-x-20 gap-y-10 lg:grid-cols-2">
            <!-- Left column -->
            <div class="space-y-8">
              <BaseSelectField
                v-model="addAccountType"
                label="Tipo de cuenta"
                placeholder="Selecciona"
                :options="typeAccount"
              />

              <SelectBank v-model="addAccountBank" label="Banco" placeholder="Selecciona" />

              <BaseAlert
                text="Operamos en Lima con todos los bancos. Y en  provincia con el BCP y cuentas digitales Interbank."
                type="primary"
                closable
              />

              <div class="pt-2">
                <p class="mb-2 text-sm font-medium text-[#666666]">Moneda</p>

                <div class="grid grid-cols-2 gap-6">
                  <ButtonCurrency
                    label="SOLES"
                    :bgColor="currency === 'PEN' ? '#060F26' : '#FFFFFF'"
                    :hoverBgColor="currency === 'PEN' ? '#0B1638' : '#F7F8FC'"
                    :textColor="currency === 'PEN' ? '#FFFFFF' : '#A7A7A7'"
                    :bgClass="currency === 'PEN' ? undefined : 'bg-white border-[#D8DDE8]'"
                    :hoverBgClass="currency === 'PEN' ? undefined : 'hover:bg-[#F7F8FC] hover:border-[#C9CFDB]'"
                    :textClass="currency === 'PEN' ? undefined : 'text-[#A7A7A7]'"
                    :fullWidth="true"
                    @click="currency = 'PEN'"
                  />

                  <ButtonCurrency
                    label="DÓLARES"
                    :bgColor="currency === 'USD' ? '#060F26' : '#FFFFFF'"
                    :hoverBgColor="currency === 'USD' ? '#0B1638' : '#F7F8FC'"
                    :textColor="currency === 'USD' ? '#FFFFFF' : '#A7A7A7'"
                    :bgClass="currency === 'USD' ? undefined : 'bg-white border-[#D8DDE8]'"
                    :hoverBgClass="currency === 'USD' ? undefined : 'hover:bg-[#F7F8FC] hover:border-[#C9CFDB]'"
                    :textClass="currency === 'USD' ? undefined : 'text-[#A7A7A7]'"
                    :fullWidth="true"
                    @click="currency = 'USD'"
                  />
                </div>
              </div>
            </div>

            <!-- Right column -->
            <div class="space-y-8">
              <BaseTextField
                v-model="addAccountNumber"
                label="Número de cuenta"
                type="number"
                placeholder="Escribe tu cuenta destino"
              />

              <BaseTextField
                v-model="addAccountAlias"
                label="Ponle nombre a tu cuenta"
                type="text"
                placeholder="Escribe un alias"
              />

              <BaseCheckbox
                id="account-owner"
                v-model="addAccountAcceptedOwner"
                text="Declaro que esta cuenta es mía y NO de un tercero"
                :linkText="{ text: 'Es obligatorio que la cuenta esté a tu nombre para que el cambio sea exitoso' }"
              />

              <div class="pt-6 lg:pt-12">
                <div class="ml-auto w-full max-w-[420px]">
                  <BaseButton
                    label="AGREGAR Y USAR"
                    bgColor="#00E3C2"
                    textColor="#060F26"
                    @click="submit"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  </Teleport>
</template>
