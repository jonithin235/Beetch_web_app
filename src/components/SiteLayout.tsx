import type { ReactNode } from 'react'
import { business } from '../data/business'
import { SiteHeader } from './SiteHeader'

export function SiteLayout({ children, cataloguePage = false }: { children: ReactNode; cataloguePage?: boolean }) {
  return (
    <>
      <SiteHeader cataloguePage={cataloguePage} />
      <main id="main" tabIndex={-1}>{children}</main>
      <footer className="site-footer">
        <div className="shell flex flex-wrap items-center justify-between gap-x-6 gap-y-2">
          <span className="font-semibold">{business.name}</span>
          <span>{business.locality}</span>
        </div>
      </footer>
    </>
  )
}
