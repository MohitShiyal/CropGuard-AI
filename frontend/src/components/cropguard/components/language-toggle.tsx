import React from 'react'
import { useLanguage } from '@/context/LanguageContext'
import { Language } from '@/lib/translations'
import { Globe } from 'lucide-react'

const LANGUAGES: { code: Language; label: string; nativeName: string }[] = [
  { code: 'en', label: 'EN', nativeName: 'English' },
  { code: 'hi', label: 'HI', nativeName: 'हिन्दी' },
  { code: 'mr', label: 'MR', nativeName: 'मराठी' },
]

export function LanguageToggle() {
  const { currentLang, setLanguage } = useLanguage()

  return (
    <div className="inline-flex items-center gap-1 rounded-full border border-border/60 bg-card/80 p-1 backdrop-blur-md shadow-sm">
      <div className="flex items-center pl-2 pr-1 text-primary">
        <Globe className="h-3.5 w-3.5" aria-hidden="true" />
      </div>
      {LANGUAGES.map((lang) => {
        const active = currentLang === lang.code
        return (
          <button
            key={lang.code}
            type="button"
            onClick={() => setLanguage(lang.code)}
            aria-label={`Switch to ${lang.nativeName}`}
            className={`rounded-full px-2.5 py-1 text-xs font-semibold transition-all ${
              active
                ? 'bg-primary text-primary-foreground shadow-sm'
                : 'text-muted-foreground hover:bg-secondary hover:text-foreground'
            }`}
          >
            {lang.nativeName}
          </button>
        )
      })}
    </div>
  )
}
