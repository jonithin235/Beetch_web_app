export interface ProductImage {
  path: string
  alt: string
  representative?: boolean
  catalogueSheet?: boolean
}

interface ProductVariant {
  model: string
  specifications: Readonly<Record<string, string>>
}

export type ProductIllustration =
  | 'transmission-jack'
  | 'mma-welder'
  | 'mig-welder'

interface ProductDetails {
  id: string
  name: string
  brand?: string
  brandLogo?: string
  model?: string
  description: string
  category?: string
  additionalCategories?: readonly string[]
  specification?: string
  specifications?: Readonly<Record<string, string>>
  variants?: readonly ProductVariant[]
  features?: readonly string[]
  notes?: readonly string[]
  previousIds?: readonly string[]
  additionalImages?: readonly ProductImage[]
}

export type Product = ProductDetails & (
  | { image: ProductImage; illustration?: never }
  | { image?: never; illustration: ProductIllustration; model: string }
)
