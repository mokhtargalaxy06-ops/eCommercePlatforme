import axios from 'axios'

export function getAuthError(error: unknown): string {
  if (!axios.isAxiosError(error)) {
    return 'Something went wrong. Please try again.'
  }

  const errors = error.response?.data?.errors
  if (errors && typeof errors === 'object') {
    const first = Object.values(errors)[0]

    if (Array.isArray(first) && first[0]) {
      return String(first[0])
    }
  }

  return error.response?.data?.message ?? 'Something went wrong. Please try again.'
}
