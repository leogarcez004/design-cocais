One-line: The Cocais conversion-CTA button — WhatsApp green is the primary action, navy/cyan/ghost are editorial alternates.

```jsx
<Button variant="wa" href={waLink}>Faça seu pedido</Button>
<Button variant="primary">Conheça o laboratório</Button>
<Button variant="cyan" size="sm">Ver produtos</Button>
<Button variant="ghost-dark" block>Saiba mais</Button>
```

Variants: `wa` (WhatsApp green, the main CTA — pair with a WhatsApp icon), `primary` (navy ink → primary blue on hover), `cyan` (bright accent), `ghost` (light surface), `ghost-dark` (dark surface). Sizes: `md` (48px) / `sm` (44px). `block` for full-width on mobile. Renders an `<a>` when `href` is passed.
