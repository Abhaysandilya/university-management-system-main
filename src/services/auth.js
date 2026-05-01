const STORAGE_KEY = 'ums_user'

export const getUser = () => {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null')
  } catch {
    return null
  }
}

export const setUser = (user) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(user))
}

export const clearUser = () => {
  localStorage.removeItem(STORAGE_KEY)
}

export const isAuthenticated = () => Boolean(getUser())
