import type { ProductIllustration } from '../data/product-types'

const drawings: Record<ProductIllustration, string> = {
  'transmission-jack': 'M41 19q8 17 31 17t31-17 M61 36v6h22v-6 M69 42v46h6V42 M59 88h26v8H59z M59 92H37m48 0h22m-35 4v6 M44 95a4 4 0 1 0 0 8 4 4 0 1 0 0-8 M100 95a4 4 0 1 0 0 8 4 4 0 1 0 0-8 M72 101h8',
  'mma-welder': 'M25 75V38l19-11h49v48l-19 11H25z M25 38h49l19-11 M74 38v48 M43 27v-8h31v8 M31 82h36 M109 82l13-21m-8 24 12-20m-16 12-3-4m7-2-2-5m6 19 5 2',
  'mig-welder': 'M25 75V38l19-11h49v48l-19 11H25z M25 38h49l19-11 M74 38v48 M43 27v-8h31v8 M31 82h36 M115 63a10 10 0 1 0 0 20 10 10 0 1 0 0-20 M115 69a4 4 0 1 0 0 8 4 4 0 1 0 0-8 M125 73v11l6 6',
}

interface ProductDrawingProps {
  kind: ProductIllustration
  model: string
  labelId: string
}

export function ProductDrawing({ kind, model, labelId }: ProductDrawingProps) {
  return (
    <span className="product-illustration">
      <svg viewBox="0 0 144 112" aria-hidden="true" fill="none">
        <path className="product-illustration-guides" d="M12 26V12h14m92 0h14v14m0 60v14h-14m-92 0H12V86 M12 56h120M72 12v88" />
        <path className="product-illustration-lines" d={drawings[kind]} />
      </svg>
      <span className="product-illustration-model">{model}</span>
      <span id={labelId}>Technical illustration</span>
    </span>
  )
}
