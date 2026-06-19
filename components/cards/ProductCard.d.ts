import * as React from "react";

/**
 * Product / SKU card — floating bottle image, index, name + size, copy.
 */
export interface ProductCardProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Two-digit index, e.g. "01". */
  idx?: string;
  /** SKU name, e.g. "Pet 510ml". */
  nome: string;
  /** Size label, e.g. "510ml". */
  tamanho?: string;
  /** Short product copy. */
  descricao?: string;
  /** Bottle image URL (transparent PNG, normalized bottom-aligned). */
  img: string;
  /** Stagger the float animation across a grid. @default 0 */
  floatDelay?: number;
}

export function ProductCard(props: ProductCardProps): JSX.Element;
