export type AccountType = 'LDAP' | 'Локальная'

export interface LabelItem {
  text: string
}

export interface AccountData {
  id: string
  label: string // raw input, displayed in form
  labels: LabelItem[] // stored format: [{ text: "элемент" }, ...]
  type: AccountType
  login: string
  password: string | null
}

export interface AccountFormState {
  label: string
  type: AccountType
  login: string
  password: string
}
