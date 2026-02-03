<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import { useAccountsStore } from '@/stores/accounts'
import type { AccountData, AccountType } from '@/types'

const props = defineProps<{
  account: AccountData
}>()

const store = useAccountsStore()

const label = ref(props.account.label)
const type = ref<AccountType>(props.account.type)
const login = ref(props.account.login)
const password = ref(props.account.password ?? '')

const errors = ref<{
  login?: boolean
  password?: boolean
}>()

const showPassword = computed(() => type.value === 'Локальная')

function validate(): boolean {
  const next: typeof errors.value = {}
  if (!login.value.trim()) next.login = true
  if (showPassword.value && !password.value.trim()) next.password = true
  errors.value = next
  return Object.keys(next).length === 0
}

function saveIfValid() {
  if (!validate()) return
  store.updateAccount(props.account.id, {
    label: label.value.slice(0, 50),
    type: type.value,
    login: login.value.trim().slice(0, 100),
    password: showPassword.value ? password.value.slice(0, 100) : null,
  })
}

function onLabelBlur() {
  saveIfValid()
}

function onLoginBlur() {
  if (validate()) {
    store.updateAccount(props.account.id, { login: login.value.trim().slice(0, 100) })
  } else {
    saveIfValid()
  }
}

function onPasswordBlur() {
  if (validate()) {
    store.updateAccount(props.account.id, {
      password: showPassword.value ? password.value.slice(0, 100) : null,
    })
  } else {
    saveIfValid()
  }
}

function onTypeChange() {
  if (type.value === 'LDAP') {
    password.value = ''
    store.updateAccount(props.account.id, { type: type.value, password: null })
  } else {
    validate()
    saveIfValid()
  }
}

function remove() {
  store.removeAccount(props.account.id)
}

watch(
  () => props.account,
  (a) => {
    label.value = a.label
    type.value = a.type
    login.value = a.login
    password.value = a.password ?? ''
  },
  { deep: true }
)
</script>

<template>
  <div
    class="rounded-xl border border-slate-200 bg-white p-6 shadow-sm transition-shadow hover:shadow-md"
  >
    <div class="mb-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      <div>
        <label class="mb-1 block text-sm font-medium text-slate-700">Метка</label>
        <input
          v-model="label"
          type="text"
          maxlength="50"
          placeholder="метка1; метка2; метка3"
          class="w-full rounded-lg border px-3 py-2 text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
          :class="{ 'border-red-500 focus:border-red-500 focus:ring-red-500': false }"
          @blur="onLabelBlur"
        />
        <p class="mt-1 text-xs text-slate-500">Введите метки через точку с запятой (;)</p>
      </div>

      <div>
        <label class="mb-1 block text-sm font-medium text-slate-700">Тип записи</label>
        <select
          v-model="type"
          class="w-full rounded-lg border px-3 py-2 text-slate-900 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
          @change="onTypeChange"
        >
          <option value="LDAP">LDAP</option>
          <option value="Локальная">Локальная</option>
        </select>
      </div>

      <div>
        <label class="mb-1 block text-sm font-medium text-slate-700">Логин</label>
        <input
          v-model="login"
          type="text"
          maxlength="100"
          placeholder="Введите логин"
          class="w-full rounded-lg border px-3 py-2 text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
          :class="{ 'border-red-500 focus:border-red-500 focus:ring-red-500': errors?.login }"
          @blur="onLoginBlur"
        />
      </div>

      <div v-if="showPassword">
        <label class="mb-1 block text-sm font-medium text-slate-700">Пароль</label>
        <input
          v-model="password"
          type="password"
          maxlength="100"
          placeholder="Введите пароль"
          class="w-full rounded-lg border px-3 py-2 text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
          :class="{ 'border-red-500 focus:border-red-500 focus:ring-red-500': errors?.password }"
          @blur="onPasswordBlur"
        />
      </div>
    </div>

    <div class="flex justify-end">
      <button
        type="button"
        class="rounded-lg bg-red-100 px-4 py-2 text-sm font-medium text-red-700 transition-colors hover:bg-red-200 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2"
        @click="remove"
      >
        Удалить
      </button>
    </div>
  </div>
</template>
