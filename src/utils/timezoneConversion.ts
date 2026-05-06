import { auth } from "@/store/auth"

/**
 * Convert local time (in user's timezone) to UTC
 * @param localTime - Time string in format "HH:mm"
 * @param timezone - IANA timezone identifier (e.g., "America/New_York")
 * @returns UTC time string in format "HH:mm"
 */
export const convertLocalTimeToUTC = (localTime: string, timezone: string): string => {
  if (!timezone || !localTime) return localTime
  
  try {
    const [hours, minutes] = localTime.split(':').map(Number)
    const today = new Date()
    
    // Create a date string for today at midnight UTC
    const year = today.getUTCFullYear()
    const month = today.getUTCMonth()
    const day = today.getUTCDate()
    const utcMidnight = new Date(Date.UTC(year, month, day, 0, 0, 0))
    
    // Get what midnight UTC is in the user's timezone
    const formatter = new Intl.DateTimeFormat('en-US', {
      timeZone: timezone,
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    })
    
    const midnightParts = formatter.formatToParts(utcMidnight)
    const tzMidnightHour = parseInt(midnightParts.find(p => p.type === 'hour')?.value || '0')
    const tzMidnightMin = parseInt(midnightParts.find(p => p.type === 'minute')?.value || '0')
    
    // Calculate offset in minutes
    const offsetMinutes = tzMidnightHour * 60 + tzMidnightMin
    
    // Calculate UTC time: local time - offset
    const totalMinutes = hours * 60 + minutes - offsetMinutes
    const utcHours = Math.floor((totalMinutes + 1440) % 1440 / 60)
    const utcMins = (totalMinutes + 1440) % 60
    
    return `${String(utcHours).padStart(2, '0')}:${String(utcMins).padStart(2, '0')}`
  } catch (e) {
    console.error('Error converting to UTC:', e)
    return localTime
  }
}

/**
 * Convert UTC time to local time (in user's timezone)
 * @param utcTime - UTC time string in format "HH:mm"
 * @param timezone - IANA timezone identifier (e.g., "America/New_York")
 * @returns Local time string in format "HH:mm"
 */
export const convertUTCToLocalTime = (utcTime: string, timezone: string): string => {
  if (!timezone || !utcTime) return utcTime
  
  try {
    const [hours, minutes] = utcTime.split(':').map(Number)
    const today = new Date()
    
    // Create UTC date
    const utcDate = new Date(Date.UTC(
      today.getUTCFullYear(),
      today.getUTCMonth(),
      today.getUTCDate(),
      hours,
      minutes,
      0
    ))
    
    // Convert to user's timezone using Intl
    const formatter = new Intl.DateTimeFormat('en-US', {
      timeZone: timezone,
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    })
    
    const parts = formatter.formatToParts(utcDate)
    const localHours = parts.find(p => p.type === 'hour')?.value || '00'
    const localMinutes = parts.find(p => p.type === 'minute')?.value || '00'
    
    return `${localHours.padStart(2, '0')}:${localMinutes.padStart(2, '0')}`
  } catch (e) {
    console.error('Error converting from UTC:', e)
    return utcTime
  }
}

export const dateTz = (date?: Date | string) => {
  const user = auth.getUser<{ time_zone_id?: string }>()
  const userTimezone = user?.time_zone_id || Intl.DateTimeFormat().resolvedOptions().timeZone
  
  const d = typeof date === 'string' ? new Date(date) : typeof date === 'undefined' ? new Date() : date;
  return new Date(d?.toLocaleString('en-US', { timeZone: userTimezone }))
}

