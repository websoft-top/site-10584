export function getTenantId(defaultTenantId = '10584') {
  if (!import.meta.client) return defaultTenantId
  try {
    return localStorage.getItem('TenantId') || defaultTenantId
  } catch {
    return defaultTenantId
  }
}

