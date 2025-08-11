import { formatDate, formatTime, formatPhoneNumber } from '@/utils/format'

describe('Format Utilities', () => {
  describe('formatDate', () => {
    it('formats date correctly', () => {
      const date = new Date('2025-01-15T10:30:00')
      expect(formatDate(date)).toBe('January 15, 2025')
    })

    it('handles invalid date', () => {
      expect(formatDate(new Date('invalid'))).toBe('Invalid Date')
    })
  })

  describe('formatTime', () => {
    it('formats time in 12-hour format', () => {
      const date = new Date('2025-01-15T14:30:00')
      expect(formatTime(date)).toBe('2:30 PM')
    })

    it('formats midnight correctly', () => {
      const date = new Date('2025-01-15T00:00:00')
      expect(formatTime(date)).toBe('12:00 AM')
    })
  })

  describe('formatPhoneNumber', () => {
    it('formats 10-digit phone number', () => {
      expect(formatPhoneNumber('1234567890')).toBe('(123) 456-7890')
    })

    it('handles phone number with dashes', () => {
      expect(formatPhoneNumber('123-456-7890')).toBe('(123) 456-7890')
    })

    it('returns original for invalid format', () => {
      expect(formatPhoneNumber('123')).toBe('123')
    })
  })
})