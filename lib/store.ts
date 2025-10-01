type Beneficiary = { id: string; alias: string; operatorId: string; msisdn: string; createdAt: string; updatedAt: string }
type Store = Map<string, Beneficiary[]> // key = userId

export const store: Store = new Map()

export function listBeneficiaries(userId: string): Beneficiary[] {
  return store.get(userId) ?? []
}

export function addBeneficiary(userId: string, b: Omit<Beneficiary, 'createdAt'|'updatedAt'>): Beneficiary {
  const now = new Date().toISOString()
  const current = listBeneficiaries(userId)
  const item = { ...b, createdAt: now, updatedAt: now }
  store.set(userId, [item, ...current])
  return item
}

export function getBeneficiary(userId: string, id: string): Beneficiary | undefined {
  return listBeneficiaries(userId).find(b => b.id === id)
}

export function updateBeneficiary(userId: string, id: string, patch: Partial<Beneficiary>): Beneficiary | undefined {
  const arr = listBeneficiaries(userId)
  const idx = arr.findIndex(b => b.id === id)
  if (idx === -1) return
  const next = { ...arr[idx], ...patch, id, updatedAt: new Date().toISOString() }
  arr[idx] = next
  store.set(userId, arr)
  return next
}

export function deleteBeneficiary(userId: string, id: string): boolean {
  const arr = listBeneficiaries(userId)
  const filtered = arr.filter(b => b.id !== id)
  store.set(userId, filtered)
  return filtered.length !== arr.length
}
