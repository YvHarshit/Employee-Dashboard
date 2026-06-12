export const validateEmail = (email: string): boolean => {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) 
}



export const validatePhone = (phone: string): boolean => {
  return /^[0-9]{10}$/.test(phone)
}

export const validateName = (name: string): boolean => {
  return name.trim().length > 1 && /^[a-zA-Z\s]+$/.test(name)
}

export const validateDepartment = (department: string): boolean => {
  return department.trim().length > 0
} 