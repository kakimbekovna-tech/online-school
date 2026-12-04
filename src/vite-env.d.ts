/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_SCHOOL_NAME?: string
  readonly VITE_SCHOOL_TAGLINE?: string
  readonly VITE_LOGO_TEXT?: string
  readonly VITE_ACCENT_COLOR?: string
  readonly VITE_CURRENCY_SYMBOL?: string
  readonly VITE_CURRENCY_CODE?: string
  readonly VITE_CURRENCY_LOCALE?: string
  readonly VITE_MANAGER_WHATSAPP?: string
  readonly VITE_MANAGER_TELEGRAM?: string
  readonly VITE_CTA_MESSAGE?: string
  readonly VITE_COURSE_PRICE?: string
  readonly VITE_TARIFF_NAME?: string
  readonly VITE_ENABLE_DARK_MODE?: string
  readonly VITE_ENABLE_COMMENTS?: string
  readonly VITE_ENABLE_PROGRESS?: string
  readonly VITE_AUTO_COMPLETE_THRESHOLD?: string
  readonly VITE_PAYWALL_BADGE?: string
  readonly VITE_PAYWALL_HINT?: string
  readonly VITE_PAYWALL_TITLE?: string
  readonly VITE_PAYWALL_SUBTITLE?: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
