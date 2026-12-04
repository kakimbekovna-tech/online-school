/**
 * White-label school config — change this file to rebrand the whole platform.
 * Swap `brand.accentColor`, texts, contacts and feature flags before a client demo.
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

export const schoolConfig: SchoolConfig = {
  brand: {
    name: 'Академия Практики',
    tagline: 'Медиа-платформа обучения для экспертов',
    logoText: 'АП',
    accentColor: 'indigo',
  },
  currency: {
    symbol: '₸',
    code: 'KZT',
    locale: 'ru-KZ',
  },
  cta: {
    managerWhatsApp: '77012509063',
    managerTelegram: 'TAKbuylife',
    defaultMessage:
      'Здравствуйте! Хочу узнать подробнее о полном доступе к курсу «Академия Практики».',
    coursePrice: 45000,
    tariffName: 'Полный доступ ко всем модулям и разборам',
  },
  features: {
    enableDarkMode: true,
    enableComments: true,
    enableProgressTracking: true,
    autoCompleteThreshold: 0.85,
  },
  paywall: {
    badge: 'PRO',
    badgeHint: 'По подписке',
    title: 'Урок доступен по подписке',
    subtitle:
      'Откройте полный доступ, чтобы смотреть закрытые модули, разборы кейсов и скачивать материалы.',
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

/** Prefilled sales message for WhatsApp / Telegram handoff. */
export function purchaseMessage(lessonTitle?: string): string {
  const { tariffName, coursePrice } = schoolConfig.cta
  const { symbol } = schoolConfig.currency
  const base = `Здравствуйте! Хочу оформить доступ к тарифу «${tariffName}» за ${coursePrice} ${symbol}.`
  return lessonTitle ? `${base} Интересует урок: «${lessonTitle}».` : base
}

export function whatsAppLink(message = schoolConfig.cta.defaultMessage): string {
  const phone = schoolConfig.cta.managerWhatsApp.replace(/\D/g, '')
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`
}

export function telegramLink(message?: string): string {
  const user = schoolConfig.cta.managerTelegram.replace(/^@/, '')
  // Prefill works best on mobile Telegram; desktop opens the chat either way.
  if (!message) return `https://t.me/${user}`
  return `https://t.me/${user}?text=${encodeURIComponent(message)}`
}

/** Apply accent palette via `data-accent` on <html> — CSS maps it to brand tokens. */
export function applyAccentTheme(accent: AccentColor = schoolConfig.brand.accentColor): void {
  document.documentElement.dataset.accent = accent
}
