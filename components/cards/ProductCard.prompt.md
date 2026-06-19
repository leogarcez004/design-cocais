One-line: SKU product card with a gently floating bottle render, used in the home product grid.

```jsx
<ProductCard idx="02" nome="Pet 510ml" tamanho="510ml"
  descricao="Sua dose de saúde para o treino ou para o dia a dia."
  img="assets/products/pet-510ml.png" floatDelay={0.6} />
```

The bottle floats on a 3.6s loop (disabled under reduced-motion). Pass `floatDelay` to stagger cards in a grid. Inherits the hover-lift from Card.
