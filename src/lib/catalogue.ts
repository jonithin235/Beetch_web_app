import { products, type Product } from '../data/products'

export const categories = [...new Set(products.flatMap(({ category, additionalCategories }) => [
  ...(category ? [category] : []),
  ...(additionalCategories ?? []),
]))]

export function matchesCategory(product: Product, category: string): boolean {
  return product.category === category || (product.additionalCategories?.includes(category) ?? false)
}

export function catalogueUrl({ category, product }: { category?: string; product?: string } = {}) {
  const params = new URLSearchParams()
  if (category) params.set('category', category)
  if (product) params.set('product', product)
  const query = params.toString()
  return query ? `./catalogue.html?${query}` : './catalogue.html'
}
