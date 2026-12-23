import { DateTime } from 'luxon'

export function formatDate(value) {
  if (!value) {
    return ''
  }

  return DateTime.fromISO(value).toFormat('yyyy.MM.dd')
}
