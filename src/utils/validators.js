export const validateEmail = (email) => {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return re.test(email)
}

export const validatePassword = (password) => {
  return password.length >= 6
}

export const validatePrice = (price) => {
  return !isNaN(price) && parseFloat(price) > 0
}

export const validateImageUrl = (url) => {
  try {
    new URL(url)
    return true
  } catch {
    return false
  }
}