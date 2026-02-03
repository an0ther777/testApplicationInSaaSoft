<script setup lang="ts">
import { useAccountsStore } from '@/stores/accounts'
import AccountForm from '@/components/AccountForm.vue'

const store = useAccountsStore()

function addAccount() {
  store.addAccount()
}
</script>

<template>
  <div class="min-h-screen bg-slate-100 py-12">
    <div class="mx-auto max-w-4xl px-4">
      <header class="mb-8 flex flex-wrap items-center justify-between gap-4">
        <h1 class="text-2xl font-bold text-slate-800">
          Управление учётными записями
        </h1>
        <button
          type="button"
          class="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
          @click="addAccount"
        >
          <span class="text-lg leading-none">+</span>
          Добавить учётную запись
        </button>
      </header>

      <p class="mb-6 text-sm text-slate-600">
        В поле «Метка» можно вводить несколько меток через точку с запятой (;).
        Максимум 50 символов.
      </p>

      <ul v-if="store.accounts.length" class="space-y-4">
        <li v-for="account in store.accounts" :key="account.id">
          <AccountForm :account="account" />
        </li>
      </ul>

      <div
        v-else
        class="rounded-xl border-2 border-dashed border-slate-300 bg-white/50 py-16 text-center text-slate-500"
      >
        Нет учётных записей. Нажмите «+» чтобы добавить.
      </div>
    </div>
  </div>
</template>
