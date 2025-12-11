/**
 * Timezone utilities for handling user timezones
 */

export const COMMON_TIMEZONES = [
  // Asia
  { value: 'Asia/Kolkata', label: 'India Standard Time (IST)', offset: '+05:30' },
  { value: 'Asia/Dubai', label: 'Gulf Standard Time (GST)', offset: '+04:00' },
  { value: 'Asia/Singapore', label: 'Singapore Time (SGT)', offset: '+08:00' },
  { value: 'Asia/Tokyo', label: 'Japan Standard Time (JST)', offset: '+09:00' },
  { value: 'Asia/Hong_Kong', label: 'Hong Kong Time (HKT)', offset: '+08:00' },
  { value: 'Asia/Shanghai', label: 'China Standard Time (CST)', offset: '+08:00' },
  { value: 'Asia/Bangkok', label: 'Indochina Time (ICT)', offset: '+07:00' },
  { value: 'Asia/Seoul', label: 'Korea Standard Time (KST)', offset: '+09:00' },

  // Europe
  { value: 'Europe/London', label: 'British Time (GMT/BST)', offset: '+00:00/+01:00' },
  { value: 'Europe/Paris', label: 'Central European Time (CET)', offset: '+01:00' },
  { value: 'Europe/Berlin', label: 'Central European Time (CET)', offset: '+01:00' },
  { value: 'Europe/Moscow', label: 'Moscow Standard Time (MSK)', offset: '+03:00' },
  { value: 'Europe/Istanbul', label: 'Turkey Time (TRT)', offset: '+03:00' },

  // Americas
  { value: 'America/New_York', label: 'Eastern Time (ET)', offset: '-05:00/-04:00' },
  { value: 'America/Chicago', label: 'Central Time (CT)', offset: '-06:00/-05:00' },
  { value: 'America/Denver', label: 'Mountain Time (MT)', offset: '-07:00/-06:00' },
  { value: 'America/Los_Angeles', label: 'Pacific Time (PT)', offset: '-08:00/-07:00' },
  { value: 'America/Toronto', label: 'Eastern Time - Toronto', offset: '-05:00/-04:00' },
  { value: 'America/Vancouver', label: 'Pacific Time - Vancouver', offset: '-08:00/-07:00' },
  { value: 'America/Mexico_City', label: 'Central Time - Mexico', offset: '-06:00' },
  { value: 'America/Sao_Paulo', label: 'Brasilia Time (BRT)', offset: '-03:00' },

  // Pacific
  { value: 'Australia/Sydney', label: 'Australian Eastern Time (AEST)', offset: '+10:00/+11:00' },
  { value: 'Australia/Melbourne', label: 'Australian Eastern Time (AEST)', offset: '+10:00/+11:00' },
  { value: 'Australia/Perth', label: 'Australian Western Time (AWST)', offset: '+08:00' },
  { value: 'Pacific/Auckland', label: 'New Zealand Time (NZST)', offset: '+12:00/+13:00' },

  // Africa
  { value: 'Africa/Cairo', label: 'Eastern European Time (EET)', offset: '+02:00' },
  { value: 'Africa/Johannesburg', label: 'South Africa Standard Time (SAST)', offset: '+02:00' },
  { value: 'Africa/Lagos', label: 'West Africa Time (WAT)', offset: '+01:00' },

  // UTC
  { value: 'UTC', label: 'Coordinated Universal Time (UTC)', offset: '+00:00' },
]

/**
 * Detect user's timezone from browser
 */
export function detectUserTimezone(): string {
  try {
    return Intl.DateTimeFormat().resolvedOptions().timeZone
  } catch (error) {
    return 'UTC'
  }
}

/**
 * Format date in user's timezone
 */
export function formatDateInTimezone(
  dateString: string | null,
  timezone: string = 'UTC',
  options: Intl.DateTimeFormatOptions = {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }
): string {
  if (!dateString) return 'Not set'

  try {
    const date = new Date(dateString)
    return date.toLocaleString('en-US', {
      ...options,
      timeZone: timezone,
    })
  } catch (error) {
    return 'Invalid date'
  }
}

/**
 * Convert local datetime-local input to ISO string in UTC
 */
export function localDateTimeToUTC(localDateTime: string, timezone: string): string {
  // datetime-local format: YYYY-MM-DDTHH:mm
  // We need to interpret this as being in the user's timezone and convert to UTC

  const date = new Date(localDateTime)

  // Get the date parts in the user's timezone
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: timezone,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  }).formatToParts(date)

  const partsMap = Object.fromEntries(parts.map(p => [p.type, p.value]))

  // Create a date string in the user's timezone
  const tzDate = new Date(`${partsMap.year}-${partsMap.month}-${partsMap.day}T${partsMap.hour}:${partsMap.minute}:${partsMap.second}`)

  return tzDate.toISOString()
}

/**
 * Convert UTC ISO string to local datetime-local format
 */
export function utcToLocalDateTime(utcString: string | null, timezone: string): string {
  if (!utcString) return ''

  try {
    const date = new Date(utcString)

    // Get date parts in user's timezone
    const parts = new Intl.DateTimeFormat('en-US', {
      timeZone: timezone,
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    }).formatToParts(date)

    const partsMap = Object.fromEntries(parts.map(p => [p.type, p.value]))

    // Format for datetime-local input: YYYY-MM-DDTHH:mm
    return `${partsMap.year}-${partsMap.month}-${partsMap.day}T${partsMap.hour}:${partsMap.minute}`
  } catch (error) {
    return ''
  }
}

/**
 * Get current datetime in local format for datetime-local input
 */
export function getCurrentLocalDateTime(timezone: string): string {
  return utcToLocalDateTime(new Date().toISOString(), timezone)
}

/**
 * Get timezone display name
 */
export function getTimezoneDisplay(timezone: string): string {
  const tz = COMMON_TIMEZONES.find(t => t.value === timezone)
  return tz ? tz.label : timezone
}
