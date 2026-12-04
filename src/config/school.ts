/**
 * White-label school config.
 *
 * Client-specific values come only from VITE_* env vars
 * (Vercel Environment Variables or local `.env.local`).
 * No client brand / contact / price fallbacks are embedded in the bundle —
 * missing env yields empty strings (set `.env.local` or Vercel env).
 */
export type AccentColor = 'indigo' | 'emerald' | 'rose' | 'amber'

export interface SchoolConfig {
  brand: {
    name: string
    tagline: string
    logoText: string
    accentColor: AccentColor
  }
  currency: {
    symbol: string
    code: string
    locale: string
  }
  cta: {
    managerWhatsApp: string
    managerTelegram: string
    defaultMessage: string
    coursePrice: number
    tariffName: string
  }
  features: {
    enableDarkMode: boolean
    enableComments: boolean
    enableProgressTracking: boolean
    autoCompleteThreshold: number
  }
  paywall: {
    badge: string
    badgeHint: string
    title: string
    subtitle: string
  }
}

const ACCENTS: AccentColor[] = ['indigo', 'emerald', 'rose', 'amber']

function envString(key: keyof ImportMetaEnv, fallback = ''): string {
  const value = import.meta.env[key]
  return typeof value === 'string' && value.trim() ? value.trim() : fallback
}

function envNumber(key: keyof ImportMetaEnv, fallback: number): number {
  const raw = import.meta.env[key]
  if (typeof raw !== 'string' || !raw.trim()) return fallback
  const n = Number(raw)
  return Number.isFinite(n) ? n : fallback
}

function envBool(key: keyof ImportMetaEnv, fallback: boolean): boolean {
  const raw = import.meta.env[key]
  if (typeof raw !== 'string' || !raw.trim()) return fallback
  const normalized = raw.trim().toLowerCase()
  if (['1', 'true', 'yes', 'on'].includes(normalized)) return true
  if (['0', 'false', 'no', 'off'].includes(normalized)) return false
  return fallback
}

function envAccent(fallback: AccentColor = 'indigo'): AccentColor {
  const raw = envString('VITE_ACCENT_COLOR', fallback).toLowerCase()
  return (ACCENTS.includes(raw as AccentColor) ? raw : fallback) as AccentColor
}

export const schoolConfig: SchoolConfig = {
  brand: {
    name: envString('VITE_SCHOOL_NAME'),
    tagline: envString('VITE_SCHOOL_TAGLINE'),
    logoText: envString('VITE_LOGO_TEXT'),
    accentColor: envAccent('indigo'),
  },
  currency: {
    symbol: envString('VITE_CURRENCY_SYMBOL', '₸'),
    code: envString('VITE_CURRENCY_CODE', 'KZT'),
    locale: envString('VITE_CURRENCY_LOCALE', 'ru-KZ'),
  },
  cta: {
    managerWhatsApp: envString('VITE_MANAGER_WHATSAPP'),
    managerTelegram: envString('VITE_MANAGER_TELEGRAM'),
    defaultMessage: envString('VITE_CTA_MESSAGE'),
    coursePrice: envNumber('VITE_COURSE_PRICE', 0),
    tariffName: envString('VITE_TARIFF_NAME'),
  },
  features: {
    enableDarkMode: envBool('VITE_ENABLE_DARK_MODE', true),
    enableComments: envBool('VITE_ENABLE_COMMENTS', true),
    enableProgressTracking: envBool('VITE_ENABLE_PROGRESS', true),
    autoCompleteThreshold: envNumber('VITE_AUTO_COMPLETE_THRESHOLD', 0.85),
  },
  paywall: {
    badge: envString('VITE_PAYWALL_BADGE', 'PRO'),
    badgeHint: envString('VITE_PAYWALL_HINT', 'По подписке'),
    title: envString('VITE_PAYWALL_TITLE', 'Урок доступен по подписке'),
    subtitle: envString(
      'VITE_PAYWALL_SUBTITLE',
      'Откройте полный доступ, чтобы смотреть закрытые модули, разборы кейсов и скачивать материалы.',
    ),
  },
}

export function formatPrice(amount = schoolConfig.cta.coursePrice): string {
  const { locale, code, symbol } = schoolConfig.currency
  try {
    return new Intl.NumberFormat(locale, {
      style: 'currency',
      currency: code,
      maximumFractionDigits: 0,
    }).format(amount)
  } catch {
    return `${amount.toLocaleString(locale)} ${symbol}`
  }
}

/** Prefill sales message for WhatsApp / Telegram handoff. */
export function purchaseMessage(lessonTitle?: string): string {
  const { tariffName, coursePrice, defaultMessage } = schoolConfig.cta
  const { symbol } = schoolConfig.currency
  if (!tariffName) {
    return lessonTitle
      ? `${defaultMessage} Интересует урок: «${lessonTitle}».`.trim()
      : defaultMessage
  }
  const base = `Здравствуйте! Хочу оформить доступ к тарифу «${tariffName}» за ${coursePrice} ${symbol}.`
  return lessonTitle ? `${base} Интересует урок: «${lessonTitle}».` : base
}

export function whatsAppLink(message = schoolConfig.cta.defaultMessage): string {
  const phone = schoolConfig.cta.managerWhatsApp.replace(/\D/g, '')
  if (!phone) return '#'
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`
}

export function telegramLink(message?: string): string {
  const user = schoolConfig.cta.managerTelegram.replace(/^@/, '')
  if (!user) return '#'
  if (!message) return `https://t.me/${user}`
  return `https://t.me/${user}?text=${encodeURIComponent(message)}`
}

/** Apply accent palette via `data-accent` on <html>. */
export function applyAccentTheme(accent: AccentColor = schoolConfig.brand.accentColor): void {
  document.documentElement.dataset.accent = accent
}
