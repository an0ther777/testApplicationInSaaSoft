import { defineStore } from 'pinia'
import { ref, watch } from 'vue'
import type { AccountData, AccountType, LabelItem } from '@/types'

const STORAGE_KEY = 'account-manager-accounts'

function parseLabels(labelInput: string): LabelItem[] {
  if (!labelInput.trim()) return []
  return labelInput
    .split(';')
    .map((s) => s.trim())
    .filter(Boolean)
    .map((text) => ({ text }))
}

function labelsToString(labels: LabelItem[]): string {
  return labels.map((l) => l.text).join('; ')
}

function loadFromStorage(): AccountData[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw) as AccountData[]
    return parsed.map((a) => ({
      ...a,
      label: labelsToString(a.labels ?? []),
      type: a.type as AccountType,
    }))
  } catch {
    return []
  }
}

function saveToStorage(accounts: AccountData[]) {
  const toSave = accounts.map(({ label, labels, ...rest }) => ({
    ...rest,
    labels: parseLabels(label),
  }))
  localStorage.setItem(STORAGE_KEY, JSON.stringify(toSave))
}

export const useAccountsStore = defineStore('accounts', () => {
  const accounts = ref<AccountData[]>(loadFromStorage())

  watch(
    accounts,
    (val) => saveToStorage(val),
    { deep: true }
  )

  function addAccount(): string {
    const id = crypto.randomUUID()
    accounts.value.push({
      id,
      label: '',
      labels: [],
      type: 'Локальная',
      login: '',
      password: '',
    })
    return id
  }

  function removeAccount(id: string) {
    accounts.value = accounts.value.filter((a) => a.id !== id)
  }

  function updateAccount(
    id: string,
    data: {
      label?: string
      type?: AccountType
      login?: string
      password?: string | null
    }
  ) {
    const acc = accounts.value.find((a) => a.id === id)
    if (!acc) return
    if (data.label !== undefined) {
      acc.label = data.label.slice(0, 50)
      acc.labels = parseLabels(data.label)
    }
    if (data.type !== undefined) {
      acc.type = data.type
      if (data.type === 'LDAP') acc.password = null
    }
    if (data.login !== undefined) acc.login = data.login.slice(0, 100)
    if (data.password !== undefined) acc.password = data.password
  }

  return { accounts, addAccount, removeAccount, updateAccount }
})
