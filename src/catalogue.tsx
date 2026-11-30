import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { ProductCatalogue } from './components/ProductCatalogue'
import { SiteLayout } from './components/SiteLayout'
import './styles.css'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <SiteLayout cataloguePage>
      <ProductCatalogue />
    </SiteLayout>
  </StrictMode>,
)
