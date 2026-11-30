import { products } from '../data/products'
import { assetUrl } from '../lib/assets'
import { catalogueUrl, matchesCategory } from '../lib/catalogue'

const categorySamples = [
  'btali-bt-1000-hpw',
  'elgi-air-compressor',
  'hydraulic-garage-jack',
  'eastman-hand-tools',
  'janatics-pneumatic-products',
  'tryd-inverter-welders',
].flatMap((id) => {
  const product = products.find((entry) => entry.id === id)
  if (!product?.category || !product.image) return []
  const category = product.category
  const count = products.filter((entry) => matchesCategory(entry, category)).length
  return [{ category, count, image: product.image }]
})

const featuredProducts = [
  'btali-bt-2200-hpw',
  'tech-fanatics-dent-pro-tf-550',
  'tech-fanatics-cut-80',
].flatMap((id) => {
  const product = products.find((entry) => entry.id === id)
  return product?.image ? [{ id, name: product.name, category: product.category, image: product.image }] : []
})

export function ProductPreview() {
  return (
    <section id="products" className="product-preview section-space" aria-labelledby="preview-title" tabIndex={-1}>
      <div className="shell">
        <div className="product-preview-header" data-scroll-reveal>
          <h2 id="preview-title" className="section-title">Shop by category</h2>
          <a className="button button-primary" href={catalogueUrl()}>View full catalogue</a>
        </div>
        <ul className="category-preview-grid">
          {categorySamples.map(({ category, count, image }) => (
            <li key={category}>
              <a className="category-preview-card" href={catalogueUrl({ category })} data-scroll-reveal>
                <span className="category-preview-photo">
                  <img src={assetUrl(image.path)} alt="" loading="lazy" decoding="async" />
                </span>
                <span className="category-preview-label">
                  <strong>{category}</strong>
                  <span>{count} {count === 1 ? 'product' : 'products'}</span>
                </span>
              </a>
            </li>
          ))}
        </ul>
        <div className="featured-products">
          <h3 data-scroll-reveal>Featured products</h3>
          <ul className="featured-grid">
            {featuredProducts.map((product) => (
              <li key={product.id}>
                <a className="featured-card" href={catalogueUrl({ category: product.category, product: product.id })} data-scroll-reveal>
                  <span className="featured-photo">
                    <img src={assetUrl(product.image.path)} alt={product.image.alt} loading="lazy" decoding="async" />
                  </span>
                  <span className="featured-label">
                    <span className="product-brand">{product.category}</span>
                    <strong className="product-title">{product.name}</strong>
                    <span className="product-action">View details</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
