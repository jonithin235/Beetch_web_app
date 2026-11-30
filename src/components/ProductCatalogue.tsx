import { useLayoutEffect, useRef, useState } from 'react'
import { business } from '../data/business'
import { products } from '../data/products'
import type { Product } from '../data/products'
import { assetUrl } from '../lib/assets'
import { categories, matchesCategory } from '../lib/catalogue'
import { Icon } from './Icon'
import { ProductDrawing } from './ProductDrawing'

function normalizeSearch(text: string) {
  return text.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ').trim()
}

const searchIndex = products.map((product) => ({
  product,
  text: normalizeSearch([
    product.name, product.brand, product.model, product.category, product.specification, product.description,
    ...(product.additionalCategories ?? []),
    ...(product.features ?? []),
    ...Object.entries(product.specifications ?? {}).flat(),
    ...(product.variants ?? []).flatMap(({ model, specifications }) => [model, ...Object.entries(specifications).flat()]),
  ].join(' ')),
}))

function catalogueSelection() {
  const params = new URLSearchParams(window.location.search)
  const productId = params.get('product')
  const product = productId ? products.find(({ id, previousIds }) => (
    id === productId || previousIds?.includes(productId)
  )) : undefined
  const requestedCategory = params.get('category')
  const category = requestedCategory && (!product || matchesCategory(product, requestedCategory))
    ? requestedCategory
    : product?.category
  return {
    category: category && categories.includes(category) ? category : null,
    productId: product?.id ?? null,
  }
}

interface CardProps {
  product: Product
  expanded: boolean
  onToggle: () => void
}

function SpecificationList({ entries }: { entries: Readonly<Record<string, string>> }) {
  return (
    <dl>
      {Object.entries(entries).map(([label, value]) => (
        <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
      ))}
    </dl>
  )
}

function ProductCard({ product, expanded, onToggle }: CardProps) {
  const buttonId = `toggle-${product.id}`
  const detailsId = `details-${product.id}`
  const imageLabelId = `${buttonId}-image`
  const enquirySubject = encodeURIComponent(`Product enquiry: ${product.name}`)
  const catalogueSheet = product.image?.catalogueSheet
    ? product.image
    : product.additionalImages?.find((image) => image.catalogueSheet)
  const additionalPhotos = product.additionalImages?.filter((image) => !image.catalogueSheet) ?? []

  return (
    <article className="product-card" id={`product-${product.id}`} data-expanded={expanded}>
      <button
        id={buttonId}
        className="product-toggle"
        type="button"
        aria-labelledby={`${buttonId}-title ${buttonId}-action`}
        aria-describedby={product.illustration || product.image?.representative ? imageLabelId : undefined}
        aria-expanded={expanded}
        aria-controls={detailsId}
        onClick={onToggle}
      >
        <span className="product-photo">
          {product.image
            ? <img src={assetUrl(product.image.path)} alt={product.image.alt} loading="lazy" decoding="async" />
            : <ProductDrawing kind={product.illustration} model={product.model} labelId={imageLabelId} />}
        </span>
        <span className="product-label">
          <span className="product-brand">
            {product.brandLogo && <img className="product-brand-logo" src={assetUrl(product.brandLogo)} alt="" loading="lazy" />}
            {product.brand ?? product.category}
          </span>
          <span id={`${buttonId}-title`} className="product-title">{product.name}</span>
          {(product.specification || product.model) && (
            <span className="product-specification">{product.specification ?? product.model}</span>
          )}
          {product.image?.representative && (
            <span id={imageLabelId} className="product-specification">Representative photo</span>
          )}
          <span className="product-action">
            <span id={`${buttonId}-action`}>{expanded ? 'Hide details' : 'View details'}</span>
            <span className="disclosure-icon" aria-hidden="true" />
          </span>
        </span>
      </button>
      <div id={detailsId} className="product-disclosure" aria-hidden={!expanded} inert={!expanded}>
        <div className="overflow-hidden">
          <div className="product-details">
            <p>{product.description}</p>
            <div className="product-detail-actions">
              <a
                className="button button-primary product-enquiry"
                href={`mailto:${business.email}?subject=${enquirySubject}`}
                aria-label={`Email about this product: ${product.name}`}
              >
                <Icon name="mail" />
                Email about this product
              </a>
              {catalogueSheet && (
                <a className="product-sheet-link" href={assetUrl(catalogueSheet.path)} target="_blank" rel="noopener">
                  View full catalogue sheet
                </a>
              )}
            </div>
            {(product.model || product.specifications) && (
              <div className="product-detail-group">
                <h3>Specifications</h3>
                <SpecificationList entries={{ ...(product.model && { Model: product.model }), ...product.specifications }} />
              </div>
            )}
            {product.variants?.map(({ model, specifications }) => (
              <div className="product-detail-group" key={model}>
                <h3>{model}</h3>
                <SpecificationList entries={specifications} />
              </div>
            ))}
            {product.features && (
              <div className="product-detail-group">
                <h3>Features and accessories</h3>
                <ul>{product.features.map((feature) => <li key={feature}>{feature}</li>)}</ul>
              </div>
            )}
            {product.notes && (
              <div className="product-detail-group">
                <h3>Use and safety notes</h3>
                <ul>{product.notes.map((note) => <li key={note}>{note}</li>)}</ul>
              </div>
            )}
            {additionalPhotos.length > 0 && (
              <div className="mt-4 grid grid-cols-2 gap-2">
                {additionalPhotos.map((image) => (
                  <img key={image.path} src={assetUrl(image.path)} alt={image.alt} loading="lazy" />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </article>
  )
}

export function ProductCatalogue() {
  const [initialSelection] = useState(catalogueSelection)
  const [selectedCategory, setSelectedCategory] = useState(initialSelection.category)
  const [openProduct, setOpenProduct] = useState(initialSelection.productId)
  const [query, setQuery] = useState('')
  const searchRef = useRef<HTMLInputElement>(null)
  const layoutRef = useRef<HTMLDivElement>(null)
  const filtersRef = useRef<HTMLDivElement>(null)
  const terms = normalizeSearch(query).split(' ').filter(Boolean)
  const visibleProducts = searchIndex.filter(({ product, text }) => (
    (!selectedCategory || matchesCategory(product, selectedCategory)) && terms.every((term) => text.includes(term))
  ))

  useLayoutEffect(() => {
    if (!initialSelection.productId) return
    document.getElementById(`toggle-${initialSelection.productId}`)?.focus({ preventScroll: true })
    document.getElementById(`product-${initialSelection.productId}`)?.scrollIntoView({ block: 'start', behavior: 'instant' })
  }, [initialSelection.productId])

  function selectCategory(category: string | null) {
    if (category === selectedCategory) return

    const layout = layoutRef.current
    const filters = filtersRef.current
    if (layout && filters && layout.getBoundingClientRect().top < filters.getBoundingClientRect().top) {
      layout.scrollIntoView({ block: 'start', behavior: 'instant' })
    }

    setSelectedCategory(category)
    const url = new URL(window.location.href)
    url.searchParams.delete('product')
    if (category) url.searchParams.set('category', category)
    else url.searchParams.delete('category')
    window.history.replaceState(window.history.state, '', url)
    if (category !== null && !products.some((product) => product.id === openProduct && matchesCategory(product, category))) {
      setOpenProduct(null)
    }
  }

  function resetFilters() {
    setQuery('')
    selectCategory(null)
    searchRef.current?.focus()
  }

  return (
    <section id="products" className="catalogue section-space" aria-labelledby="catalogue-title" tabIndex={-1}>
      <div className="shell">
        <div className="catalogue-heading">
          <h1 id="catalogue-title" className="section-title">Product catalogue</h1>
          <label className="catalogue-search">
            <span>Search products</span>
            <span className="catalogue-search-field">
              <Icon name="search" />
              <input
                ref={searchRef}
                type="search"
                value={query}
                placeholder="Name, brand, model or specification"
                aria-controls="product-grid"
                onChange={(event) => setQuery(event.currentTarget.value)}
              />
            </span>
          </label>
        </div>
        <div className="catalogue-layout" ref={layoutRef}>
          <div className="catalogue-filters" ref={filtersRef}>
            <label className="category-select">
              <span>Category</span>
              <select
                value={selectedCategory ?? ''}
                aria-controls="product-grid"
                onChange={(event) => selectCategory(event.currentTarget.value || null)}
              >
                <option value="">All Products</option>
                {categories.map((category) => <option key={category}>{category}</option>)}
              </select>
            </label>
            <div className="category-filters" role="group" aria-label="Filter products by category">
              {[null, ...categories].map((category) => (
                <button
                  className="category-filter"
                  key={category ?? 'all'}
                  type="button"
                  aria-pressed={selectedCategory === category}
                  aria-controls="product-grid"
                  onClick={() => selectCategory(category)}
                >
                  {category ?? 'All Products'}
                </button>
              ))}
            </div>
          </div>
          <div className="min-w-0">
            <div className="catalogue-results">
              <p className="catalogue-count" role="status">
                {visibleProducts.length} {visibleProducts.length === 1 ? 'product' : 'products'}
                {selectedCategory && ` in ${selectedCategory}`}
              </p>
              {(selectedCategory || query) && <button className="catalogue-reset" type="button" onClick={resetFilters}>Reset filters</button>}
            </div>
            <div id="product-grid" className="grid items-start gap-4 lg:grid-cols-2 lg:gap-6">
              {visibleProducts.map(({ product }) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  expanded={openProduct === product.id}
                  onToggle={() => setOpenProduct((current) => current === product.id ? null : product.id)}
                />
              ))}
            </div>
            {visibleProducts.length === 0 && <p className="catalogue-empty">No matching products. Try a different search or category.</p>}
          </div>
        </div>
      </div>
    </section>
  )
}
