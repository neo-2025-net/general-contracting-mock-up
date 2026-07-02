'use client'

import { LanguageProvider } from '@/app/context/LanguageContext'
import { CursorProvider } from '@/app/context/CursorContext'
import { CustomCursor } from '@/components/CustomCursor'

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <CursorProvider>
      <LanguageProvider>
        <div className="w-full overflow-hidden cursor-custom">
          <CustomCursor />
          {children}
        </div>
      </LanguageProvider>
    </CursorProvider>
  )
}
