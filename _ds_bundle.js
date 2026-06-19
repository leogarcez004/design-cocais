/* @ds-bundle: {"format":3,"namespace":"CocaisDesignSystem_441152","components":[{"name":"Card","sourcePath":"components/cards/Card.jsx"},{"name":"ProductCard","sourcePath":"components/cards/ProductCard.jsx"},{"name":"StatCard","sourcePath":"components/cards/StatCard.jsx"},{"name":"Badge","sourcePath":"components/core/Badge.jsx"},{"name":"Button","sourcePath":"components/core/Button.jsx"},{"name":"Eyebrow","sourcePath":"components/core/Eyebrow.jsx"},{"name":"Field","sourcePath":"components/forms/Field.jsx"},{"name":"ContactBar","sourcePath":"components/marketing/ContactBar.jsx"},{"name":"Marquee","sourcePath":"components/marketing/Marquee.jsx"}],"sourceHashes":{"components/cards/Card.jsx":"4295b95380e6","components/cards/ProductCard.jsx":"5ecdc93d3ab9","components/cards/StatCard.jsx":"42b1d1d86530","components/core/Badge.jsx":"eb57fcb7317d","components/core/Button.jsx":"a856cecc8bcf","components/core/Eyebrow.jsx":"4e7588e182d8","components/forms/Field.jsx":"d5d6343595e1","components/marketing/ContactBar.jsx":"19032faa3192","components/marketing/Marquee.jsx":"95f5f69d442e","ui_kits/site/Site.jsx":"d0b2180ff46d"},"inlinedExternals":[],"unexposedExports":[]} */

(() => {

const __ds_ns = (window.CocaisDesignSystem_441152 = window.CocaisDesignSystem_441152 || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// components/cards/Card.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
let injected = false;
function useStyles() {
  if (injected || typeof document === "undefined") return;
  injected = true;
  const css = `
.cds-card{background:var(--card);border-radius:16px;border:1px solid var(--rule);box-shadow:var(--sh-card);}
.cds-card--flush{padding:0;overflow:hidden;}
.cds-card--pad{padding:clamp(20px,5vw,32px);}
.cds-card--hover{transition:transform .3s var(--spring),box-shadow .3s var(--spring);}
@media (hover:hover) and (pointer:fine){.cds-card--hover:hover{transform:translateY(-4px);box-shadow:var(--sh-float);}}
.cds-card--hover:active{transform:scale(.99);}`;
  const el = document.createElement("style");
  el.setAttribute("data-cds", "card");
  el.textContent = css;
  document.head.appendChild(el);
}

/**
 * Base surface card — white, 16px radius, layered soft shadow. The `hover`
 * variant lifts on pointer devices and presses on touch.
 */
function Card({
  pad = true,
  hover = false,
  children,
  className = "",
  style,
  ...rest
}) {
  useStyles();
  const cls = ["cds-card", pad ? "cds-card--pad" : "cds-card--flush", hover ? "cds-card--hover" : "", className].filter(Boolean).join(" ");
  return /*#__PURE__*/React.createElement("div", _extends({
    className: cls,
    style: style
  }, rest), children);
}
Object.assign(__ds_scope, { Card });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/cards/Card.jsx", error: String((e && e.message) || e) }); }

// components/cards/ProductCard.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
let injected = false;
function useStyles() {
  if (injected || typeof document === "undefined") return;
  injected = true;
  const css = `
@keyframes cds-prod-float{0%,100%{transform:translateY(0);}50%{transform:translateY(-10px);}}
.cds-prod{display:flex;flex-direction:column;min-height:clamp(300px,74vw,380px);
  padding:clamp(18px,4.5vw,28px) clamp(14px,3.5vw,24px);min-width:0;}
.cds-prod__idx{font-family:var(--font-mono);font-size:11px;font-weight:500;letter-spacing:0.14em;
  text-transform:uppercase;color:var(--muted);margin-bottom:16px;}
.cds-prod__imgbox{height:clamp(140px,40vw,200px);display:flex;align-items:flex-end;
  justify-content:center;overflow:hidden;}
.cds-prod__img{width:100%;height:100%;object-fit:contain;object-position:center bottom;
  display:block;transform-origin:center bottom;animation:cds-prod-float 3.6s ease-in-out infinite;}
.cds-prod__name{font-family:var(--font-display);font-weight:700;font-size:22px;letter-spacing:-0.02em;margin:0;}
.cds-prod__size{font-family:var(--font-mono);font-size:11px;font-weight:500;letter-spacing:0.14em;
  text-transform:uppercase;color:var(--secondary);}
.cds-prod__desc{font-family:var(--font-sans);font-size:13px;line-height:1.65;color:var(--muted);
  margin-top:8px;text-wrap:pretty;}
@media (prefers-reduced-motion:reduce){.cds-prod__img{animation:none;}}`;
  const el = document.createElement("style");
  el.setAttribute("data-cds", "productcard");
  el.textContent = css;
  document.head.appendChild(el);
}

/**
 * Product / SKU card — floating bottle render, index, name + size, copy.
 * Mirrors the home product grid (4 formats, one water).
 */
function ProductCard({
  idx,
  nome,
  tamanho,
  descricao,
  img,
  floatDelay = 0,
  className = "",
  ...rest
}) {
  useStyles();
  return /*#__PURE__*/React.createElement(__ds_scope.Card, _extends({
    hover: true,
    pad: false,
    className: ["cds-prod", className].filter(Boolean).join(" ")
  }, rest), idx && /*#__PURE__*/React.createElement("div", {
    className: "cds-prod__idx"
  }, idx), /*#__PURE__*/React.createElement("div", {
    className: "cds-prod__imgbox"
  }, /*#__PURE__*/React.createElement("img", {
    src: img,
    alt: nome,
    className: "cds-prod__img",
    loading: "lazy",
    decoding: "async",
    style: {
      animationDelay: `${floatDelay}s`
    }
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 20
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "baseline",
      gap: 10
    }
  }, /*#__PURE__*/React.createElement("h3", {
    className: "cds-prod__name"
  }, nome), tamanho && /*#__PURE__*/React.createElement("span", {
    className: "cds-prod__size"
  }, tamanho)), descricao && /*#__PURE__*/React.createElement("p", {
    className: "cds-prod__desc"
  }, descricao)));
}
Object.assign(__ds_scope, { ProductCard });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/cards/ProductCard.jsx", error: String((e && e.message) || e) }); }

// components/cards/StatCard.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * KPI / proof stat card — big Neulis number, uppercase label, mono note.
 * Used in the home "vitals" band (pH 5,25 · ZERO sais · 100% envase · +30 anos).
 */
function StatCard({
  value,
  label,
  note,
  className = "",
  ...rest
}) {
  return /*#__PURE__*/React.createElement(__ds_scope.Card, _extends({
    hover: true,
    className: className
  }, rest), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: "var(--font-display)",
      fontWeight: 700,
      fontSize: "clamp(38px,11vw,60px)",
      lineHeight: 1,
      letterSpacing: "-0.04em",
      color: "var(--primary)",
      textTransform: "uppercase"
    }
  }, value), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: "var(--font-sans)",
      fontWeight: 900,
      fontSize: "clamp(13px,3.6vw,15px)",
      color: "oklch(0.22 0.01 260)",
      marginTop: 14,
      textTransform: "uppercase"
    }
  }, label), note && /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      marginTop: 4,
      fontFamily: "var(--font-mono)",
      color: "#146782",
      textTransform: "uppercase",
      fontWeight: 600
    }
  }, note));
}
Object.assign(__ds_scope, { StatCard });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/cards/StatCard.jsx", error: String((e && e.message) || e) }); }

// components/core/Badge.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
let injected = false;
function useStyles() {
  if (injected || typeof document === "undefined") return;
  injected = true;
  const css = `
.cds-badge{display:inline-flex;align-items:center;gap:6px;font-family:var(--font-mono);
  font-size:11px;font-weight:600;letter-spacing:0.08em;text-transform:uppercase;
  padding:5px 11px;border-radius:999px;line-height:1;}
.cds-badge--cyan{background:var(--cyan-pale);color:var(--primary);}
.cds-badge--mint{background:var(--brand-cyan-pale);color:#0a5e52;}
.cds-badge--solid{background:var(--primary);color:#fff;}
.cds-badge--ink{background:var(--ink);color:var(--accent);}
.cds-badge--outline{background:transparent;color:var(--primary);box-shadow:inset 0 0 0 1px var(--rule);}
.cds-badge--dark{background:rgba(255,255,255,.12);color:#fff;}
.cds-badge__dot{width:6px;height:6px;border-radius:50%;background:currentColor;}`;
  const el = document.createElement("style");
  el.setAttribute("data-cds", "badge");
  el.textContent = css;
  document.head.appendChild(el);
}

/**
 * Small pill badge / tag for seals, SKU sizes and category labels.
 */
function Badge({
  tone = "cyan",
  dot = false,
  children,
  className = "",
  ...rest
}) {
  useStyles();
  const cls = ["cds-badge", `cds-badge--${tone}`, className].filter(Boolean).join(" ");
  return /*#__PURE__*/React.createElement("span", _extends({
    className: cls
  }, rest), dot && /*#__PURE__*/React.createElement("span", {
    className: "cds-badge__dot"
  }), children);
}
Object.assign(__ds_scope, { Badge });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Badge.jsx", error: String((e && e.message) || e) }); }

// components/core/Button.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
let injected = false;
function useStyles() {
  if (injected || typeof document === "undefined") return;
  injected = true;
  const css = `
.cds-btn{display:inline-flex;align-items:center;justify-content:center;gap:9px;min-height:48px;
  padding:0 22px;border-radius:12px;font-family:var(--font-ui);font-weight:600;font-size:14px;
  letter-spacing:-0.01em;cursor:pointer;border:1px solid transparent;text-decoration:none;
  white-space:nowrap;transition:transform .18s var(--ease),background .18s var(--ease),
  box-shadow .18s var(--ease),border-color .18s var(--ease),color .18s var(--ease);}
@media (hover:hover) and (pointer:fine){.cds-btn:hover{transform:translateY(-1px);}}
.cds-btn:active{transform:scale(.97);}
.cds-btn:disabled{opacity:.6;cursor:not-allowed;transform:none;}
.cds-btn--sm{min-height:44px;padding:0 16px;font-size:13px;}
.cds-btn--block{width:100%;}
.cds-btn--wa{background:var(--wa);color:#fff;box-shadow:0 10px 24px -12px rgba(37,211,102,.6);}
.cds-btn--wa:hover{background:#1ebd5a;}
.cds-btn--primary{background:var(--ink);color:#fff;box-shadow:var(--sh-cta);}
.cds-btn--primary:hover{background:var(--primary);}
.cds-btn--cyan{background:var(--accent);color:var(--ink);}
.cds-btn--cyan:hover{background:#6fe9ff;}
.cds-btn--ghost{background:transparent;color:var(--ink);border-color:var(--rule);}
.cds-btn--ghost:hover{border-color:rgba(0,41,56,.4);}
.cds-btn--ghost-dark{background:transparent;color:#fff;border-color:rgba(255,255,255,.35);}
.cds-btn--ghost-dark:hover{background:rgba(255,255,255,.08);border-color:#fff;}`;
  const el = document.createElement("style");
  el.setAttribute("data-cds", "button");
  el.textContent = css;
  document.head.appendChild(el);
}

/**
 * Cocais brand button. The WhatsApp green variant is the primary conversion CTA
 * across the brand; navy "primary" is the editorial CTA; "cyan" is the bright
 * accent action; ghost variants sit on light/dark surfaces.
 */
function Button({
  variant = "primary",
  size = "md",
  block = false,
  as,
  children,
  className = "",
  ...rest
}) {
  useStyles();
  const Tag = as || (rest.href ? "a" : "button");
  const cls = ["cds-btn", `cds-btn--${variant}`, size === "sm" ? "cds-btn--sm" : "", block ? "cds-btn--block" : "", className].filter(Boolean).join(" ");
  return /*#__PURE__*/React.createElement(Tag, _extends({
    className: cls
  }, rest), children);
}
Object.assign(__ds_scope, { Button });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Button.jsx", error: String((e && e.message) || e) }); }

// components/core/Eyebrow.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
let injected = false;
function useStyles() {
  if (injected || typeof document === "undefined") return;
  injected = true;
  const css = `
.cds-eyebrow{display:inline-flex;align-items:center;gap:8px;font-family:var(--font-mono);
  font-size:11px;font-weight:500;letter-spacing:0.14em;text-transform:uppercase;color:var(--primary);}
.cds-eyebrow--dark{color:var(--accent);}
.cds-eyebrow--muted{color:var(--muted);}
.cds-eyebrow__tick{color:var(--secondary);}`;
  const el = document.createElement("style");
  el.setAttribute("data-cds", "eyebrow");
  el.textContent = css;
  document.head.appendChild(el);
}

/**
 * Monospace uppercase eyebrow / kicker. The site favors a `//// ` tick prefix on
 * section eyebrows. Use sparingly — not on every section (anti-slop rule).
 */
function Eyebrow({
  tone = "primary",
  tick = false,
  children,
  className = "",
  ...rest
}) {
  useStyles();
  const cls = ["cds-eyebrow", tone === "dark" ? "cds-eyebrow--dark" : tone === "muted" ? "cds-eyebrow--muted" : "", className].filter(Boolean).join(" ");
  return /*#__PURE__*/React.createElement("span", _extends({
    className: cls
  }, rest), tick && /*#__PURE__*/React.createElement("span", {
    className: "cds-eyebrow__tick"
  }, "////"), children);
}
Object.assign(__ds_scope, { Eyebrow });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Eyebrow.jsx", error: String((e && e.message) || e) }); }

// components/forms/Field.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
let injected = false;
function useStyles() {
  if (injected || typeof document === "undefined") return;
  injected = true;
  const css = `
.cds-field{display:block;}
.cds-field__label{display:block;margin-bottom:7px;font-family:var(--font-mono);font-size:11px;
  font-weight:500;letter-spacing:0.1em;text-transform:uppercase;color:var(--primary);}
.cds-field__control{width:100%;min-height:50px;padding:13px 15px;background:#fff;color:var(--ink);
  border:1px solid var(--rule);border-radius:14px;font-family:var(--font-sans);font-size:16px;
  line-height:1.4;transition:border-color .18s var(--ease),box-shadow .18s var(--ease);}
textarea.cds-field__control{min-height:120px;resize:vertical;}
.cds-field__control:focus{outline:none;border-color:var(--secondary);box-shadow:0 0 0 4px rgba(0,161,198,.16);}
.cds-field__control:disabled{opacity:.65;}
.cds-field__control[readonly]{background:var(--bg);color:var(--muted);}
.cds-field__error{margin:6px 0 0;font-size:12.5px;color:var(--danger);}
.cds-field__hint{margin:6px 0 0;font-size:11px;font-family:var(--font-mono);color:var(--secondary);}`;
  const el = document.createElement("style");
  el.setAttribute("data-cds", "field");
  el.textContent = css;
  document.head.appendChild(el);
}

/**
 * Labelled form field — mono uppercase label, rounded input with cyan focus
 * ring. Renders input / textarea / select via the `as` prop.
 */
function Field({
  label,
  as = "input",
  hint,
  error,
  id,
  options,
  className = "",
  children,
  ...rest
}) {
  useStyles();
  const fieldId = id || (label ? `f-${String(label).toLowerCase().replace(/\s+/g, "-")}` : undefined);
  const Control = as === "textarea" ? "textarea" : as === "select" ? "select" : "input";
  return /*#__PURE__*/React.createElement("label", {
    className: ["cds-field", className].filter(Boolean).join(" "),
    htmlFor: fieldId
  }, label && /*#__PURE__*/React.createElement("span", {
    className: "cds-field__label"
  }, label), /*#__PURE__*/React.createElement(Control, _extends({
    id: fieldId,
    className: "cds-field__control"
  }, rest), as === "select" ? options ? options.map(o => /*#__PURE__*/React.createElement("option", {
    key: o.value ?? o,
    value: o.value ?? o
  }, o.label ?? o)) : children : undefined), error ? /*#__PURE__*/React.createElement("p", {
    className: "cds-field__error"
  }, error) : hint ? /*#__PURE__*/React.createElement("p", {
    className: "cds-field__hint"
  }, hint) : null);
}
Object.assign(__ds_scope, { Field });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Field.jsx", error: String((e && e.message) || e) }); }

// components/marketing/ContactBar.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function WhatsAppIcon({
  size = 18
}) {
  return /*#__PURE__*/React.createElement("svg", {
    viewBox: "0 0 24 24",
    width: size,
    height: size,
    fill: "currentColor",
    "aria-hidden": "true"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.71.306 1.263.489 1.694.625.712.227 1.36.195 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"
  }));
}
function InstagramIcon({
  size = 18
}) {
  return /*#__PURE__*/React.createElement("svg", {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2",
    "aria-hidden": "true"
  }, /*#__PURE__*/React.createElement("rect", {
    x: "2",
    y: "2",
    width: "20",
    height: "20",
    rx: "5.5"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "12",
    cy: "12",
    r: "4"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "17.5",
    cy: "6.5",
    r: "1",
    fill: "currentColor",
    stroke: "none"
  }));
}
let injected = false;
function useStyles() {
  if (injected || typeof document === "undefined") return;
  injected = true;
  const css = `
.cds-contactbar{display:inline-flex;align-items:center;gap:18px;background:#fff;
  border-radius:18px;padding:14px 22px;box-shadow:var(--sh-card);}
.cds-contactbar__rows{display:flex;flex-direction:column;gap:7px;}
.cds-contactbar__row{display:flex;align-items:center;gap:11px;font-family:var(--font-display);
  font-weight:700;font-size:18px;letter-spacing:-0.01em;color:var(--ink);text-decoration:none;line-height:1;}
.cds-contactbar__row svg{color:var(--primary);flex-shrink:0;}
.cds-contactbar__logo{height:34px;width:auto;display:block;}`;
  const el = document.createElement("style");
  el.setAttribute("data-cds", "contactbar");
  el.textContent = css;
  document.head.appendChild(el);
}

/**
 * White rounded contact bar from the social templates — WhatsApp number +
 * Instagram handle, with an optional Cocais logo lockup on the right.
 */
function ContactBar({
  phone = "(98) 92003-3204",
  instagram = "aguamineralcocais",
  logoSrc,
  className = "",
  ...rest
}) {
  useStyles();
  return /*#__PURE__*/React.createElement("div", _extends({
    className: ["cds-contactbar", className].filter(Boolean).join(" ")
  }, rest), /*#__PURE__*/React.createElement("div", {
    className: "cds-contactbar__rows"
  }, /*#__PURE__*/React.createElement("span", {
    className: "cds-contactbar__row"
  }, /*#__PURE__*/React.createElement(WhatsAppIcon, {
    size: 18
  }), phone), /*#__PURE__*/React.createElement("span", {
    className: "cds-contactbar__row",
    style: {
      fontSize: 16
    }
  }, /*#__PURE__*/React.createElement(InstagramIcon, {
    size: 18
  }), "@", instagram)), logoSrc && /*#__PURE__*/React.createElement("img", {
    src: logoSrc,
    alt: "Cocais",
    className: "cds-contactbar__logo"
  }));
}
Object.assign(__ds_scope, { ContactBar });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/marketing/ContactBar.jsx", error: String((e && e.message) || e) }); }

// components/marketing/Marquee.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
let injected = false;
function useStyles() {
  if (injected || typeof document === "undefined") return;
  injected = true;
  const css = `
.cds-marquee{overflow:hidden;padding:14px 0;}
.cds-marquee__track{display:flex;width:max-content;animation:cds-marquee 46s linear infinite;}
.cds-marquee--rev .cds-marquee__track{animation-direction:reverse;}
@keyframes cds-marquee{to{transform:translateX(-50%);}}
.cds-mq-seg{display:inline-flex;align-items:center;flex-shrink:0;}
.cds-mq-item{font-family:var(--font-mono);font-size:12px;font-weight:500;text-transform:uppercase;
  letter-spacing:0.14em;white-space:nowrap;padding:0 26px;display:inline-flex;align-items:center;gap:26px;}
@media (prefers-reduced-motion:reduce){.cds-marquee__track{animation:none;}}`;
  const el = document.createElement("style");
  el.setAttribute("data-cds", "marquee");
  el.textContent = css;
  document.head.appendChild(el);
}
const palettes = {
  ink: {
    bg: "var(--ink)",
    color: "var(--cyan-pale)",
    diamond: "var(--accent)"
  },
  cyan: {
    bg: "var(--sky-light)",
    color: "var(--primary)",
    diamond: "var(--secondary)"
  }
};

/**
 * Looping seal marquee — the brand's "água 100% natural · sem adição de sais …"
 * ticker. Two palettes: `ink` (navy band) and `cyan` (sky band, usually reversed).
 */
function Marquee({
  items = [],
  variant = "ink",
  reverse = false,
  className = "",
  ...rest
}) {
  useStyles();
  const p = palettes[variant] || palettes.ink;
  const seg = /*#__PURE__*/React.createElement("span", {
    className: "cds-mq-seg"
  }, /*#__PURE__*/React.createElement("span", {
    className: "cds-mq-item"
  }, items.map((it, i) => /*#__PURE__*/React.createElement("span", {
    key: i,
    style: {
      display: "inline-flex",
      alignItems: "center",
      gap: 26
    }
  }, it, /*#__PURE__*/React.createElement("span", {
    style: {
      color: p.diamond
    }
  }, "\u25C6")))));
  return /*#__PURE__*/React.createElement("div", _extends({
    className: ["cds-marquee", reverse ? "cds-marquee--rev" : "", className].filter(Boolean).join(" "),
    style: {
      background: p.bg,
      color: p.color
    },
    "aria-hidden": "true"
  }, rest), /*#__PURE__*/React.createElement("div", {
    className: "cds-marquee__track"
  }, seg, seg));
}
Object.assign(__ds_scope, { Marquee });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/marketing/Marquee.jsx", error: String((e && e.message) || e) }); }

// ui_kits/site/Site.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/* global React */
const {
  useState
} = React;
const DS = window.CocaisDesignSystem_441152;
const {
  Button,
  Eyebrow,
  Badge,
  Card,
  ProductCard,
  StatCard,
  Marquee
} = DS;
const WA = "https://wa.me/5598920033204";
const LOGO_WHITE = "../../assets/logos/logo-cocais-white.svg";
const LOGO = "../../assets/logos/logo-cocais.svg";
function WaIcon({
  size = 16
}) {
  return /*#__PURE__*/React.createElement("svg", {
    viewBox: "0 0 24 24",
    width: size,
    height: size,
    fill: "currentColor",
    "aria-hidden": "true"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51l-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487 2.683 1.156 2.683.771 3.166.723.483-.048 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347Z"
  }));
}
const NAV = ["Início", "Pureza", "Revenda", "Trabalhe na Cocais", "Links & Contato"];
function SiteHeader({
  active = "Início",
  onNav
}) {
  return /*#__PURE__*/React.createElement("header", {
    style: {
      position: "sticky",
      top: 0,
      zIndex: 40,
      background: "var(--primary)",
      borderBottom: "1px solid rgba(255,255,255,0.12)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 1200,
      margin: "0 auto",
      padding: "0 28px",
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      height: 68
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: LOGO_WHITE,
    alt: "Cocais",
    style: {
      height: 30,
      width: "auto",
      display: "block"
    }
  }), /*#__PURE__*/React.createElement("nav", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 28
    }
  }, NAV.map(n => /*#__PURE__*/React.createElement("button", {
    key: n,
    onClick: () => onNav && onNav(n),
    style: {
      background: "none",
      border: "none",
      cursor: "pointer",
      padding: "8px 2px",
      fontFamily: "var(--font-sans)",
      fontWeight: 550,
      fontSize: 14,
      letterSpacing: "-0.01em",
      color: active === n ? "var(--accent)" : "#fff",
      transition: "color .15s var(--ease)"
    }
  }, n))), /*#__PURE__*/React.createElement(Button, {
    variant: "wa",
    size: "sm",
    href: WA,
    target: "_blank"
  }, /*#__PURE__*/React.createElement(WaIcon, null), "Pedir no WhatsApp")));
}
function Hero() {
  return /*#__PURE__*/React.createElement("section", {
    style: {
      background: "#fff",
      position: "relative",
      overflow: "hidden"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 1200,
      margin: "0 auto",
      padding: "clamp(20px,9vw,24px) 28px"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "1fr 1.05fr",
      gap: 20,
      alignItems: "center"
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(Eyebrow, {
    tick: true
  }, "Fonte Pirin\xE3 \xB7 S\xE3o Lu\xEDs \u2014 MA"), /*#__PURE__*/React.createElement("h1", {
    style: {
      fontFamily: "var(--font-display)",
      fontWeight: 700,
      letterSpacing: "-0.035em",
      lineHeight: 0.95,
      fontSize: "clamp(40px,5vw,66px)",
      margin: "18px 0 0",
      color: "var(--ink)"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      color: "var(--primary)"
    }
  }, "\xE1gua pura e"), " sem", /*#__PURE__*/React.createElement("br", null), "adi\xE7\xE3o ", /*#__PURE__*/React.createElement("span", {
    style: {
      color: "var(--secondary)"
    }
  }, "de sais!")), /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: "var(--font-sans)",
      fontSize: 20,
      lineHeight: 1.55,
      color: "var(--muted)",
      maxWidth: "44ch",
      marginTop: 22
    }
  }, "A \xFAnica \xE1gua da Ilha 100% natural. Direto da Fonte Pirin\xE3 para o seu consumo!"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexWrap: "wrap",
      gap: 12,
      marginTop: 30
    }
  }, /*#__PURE__*/React.createElement(Button, {
    variant: "wa",
    href: WA,
    target: "_blank"
  }, /*#__PURE__*/React.createElement(WaIcon, null), "Fa\xE7a seu pedido"), /*#__PURE__*/React.createElement(Button, {
    variant: "ghost",
    style: {
      backgroundColor: "#d8f6ff"
    }
  }, "Conhe\xE7a nossa qualidade"))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      justifyContent: "center"
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: "../../assets/mascote/cocalito-surpreso.png",
    alt: "Cocalito",
    style: {
      width: "100%",
      maxWidth: 380,
      objectFit: "contain",
      filter: "drop-shadow(0 24px 48px rgba(0,41,56,0.18))"
    }
  })))));
}
const PRODUTOS = [{
  idx: "01",
  nome: "Pet 350ml",
  tamanho: "350ml",
  descricao: "Para lancheiras, eventos e reuniões. A Fonte Pirinã em formato que cabe em qualquer lugar.",
  img: "../../assets/products/pet-350ml-cut.png"
}, {
  idx: "02",
  nome: "Pet 510ml",
  tamanho: "510ml",
  descricao: "Sua dose de saúde para o treino ou para o dia a dia no calor da Ilha.",
  img: "../../assets/products/pet-510ml-cut.png"
}, {
  idx: "03",
  nome: "Pet 1,5L",
  tamanho: "1,5 litros",
  descricao: "Para almoços em família ou passeios. A leveza da fonte para compartilhar.",
  img: "../../assets/products/pet-1500ml-cut.png"
}, {
  idx: "04",
  nome: "Garrafão",
  tamanho: "20 litros",
  descricao: "O preferido das casas e empresas de São Luís. Saúde em grande quantidade.",
  img: "../../assets/products/garrafao-20l-cut.png"
}];
function Vitals() {
  const cards = [{
    v: "5,25",
    l: "pH na fonte",
    n: "ligeiramente ácida & leve"
  }, {
    v: "ZERO",
    l: "sais adicionados",
    n: "como a natureza entrega"
  }, {
    v: "100%",
    l: "envase mecanizado",
    n: "sem contato humano"
  }, {
    v: "+30",
    l: "anos na Ilha",
    n: "operando desde 1996"
  }];
  return /*#__PURE__*/React.createElement("section", {
    style: {
      background: "oklch(0.93 0 0)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 1080,
      margin: "0 auto",
      padding: "clamp(40px,8vw,56px) 28px"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "repeat(4,1fr)",
      gap: 24
    }
  }, cards.map(c => /*#__PURE__*/React.createElement(StatCard, {
    key: c.l,
    value: c.v,
    label: c.l,
    note: c.n
  })))));
}
function Origem() {
  return /*#__PURE__*/React.createElement("section", {
    style: {
      background: "var(--page)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 1200,
      margin: "0 auto",
      padding: "var(--sec) 28px"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "0.95fr 1.05fr",
      gap: 44,
      alignItems: "center"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      aspectRatio: "1/1",
      borderRadius: 24,
      border: "1px solid var(--rule)",
      boxShadow: "var(--sh-card)",
      background: "var(--grad-water)",
      display: "flex",
      alignItems: "flex-end",
      justifyContent: "center",
      overflow: "hidden",
      position: "relative"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      inset: 0,
      background: "radial-gradient(circle at 70% 25%, rgba(59,227,255,0.35), transparent 55%)"
    }
  }), /*#__PURE__*/React.createElement("img", {
    src: "../../assets/products/garrafao-20l-cut.png",
    alt: "Garraf\xE3o Cocais 20L",
    style: {
      height: "86%",
      objectFit: "contain",
      position: "relative",
      filter: "drop-shadow(0 20px 40px rgba(0,41,56,0.25))"
    }
  })), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h2", {
    style: {
      fontFamily: "var(--font-display)",
      fontWeight: 700,
      fontSize: "clamp(34px,4vw,52px)",
      lineHeight: 1,
      letterSpacing: "-0.03em",
      margin: 0,
      color: "var(--ink)"
    }
  }, "Brotada na mata, envasada ", /*#__PURE__*/React.createElement("span", {
    style: {
      color: "var(--primary)"
    }
  }, "sem a m\xE3o humana")), /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: "var(--font-sans)",
      fontSize: 16,
      lineHeight: 1.65,
      color: "var(--muted)",
      marginTop: 20,
      maxWidth: "54ch"
    }
  }, "Nossa extra\xE7\xE3o ocorre na Fonte Pirin\xE3, em S\xE3o Jos\xE9 de Ribamar, dentro de uma \xE1rea de preserva\xE7\xE3o permanente da Mata dos Cocais. Diferente da concorr\xEAncia, que muitas vezes vende \"\xE1gua adicionada\", o nosso envase \xE9 100% natural de fonte \u2014 somos a \xFAnica \xE1gua mineral da Ilha de S\xE3o Lu\xEDs sem adi\xE7\xE3o de sais."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexWrap: "wrap",
      gap: 12,
      marginTop: 28
    }
  }, /*#__PURE__*/React.createElement(Button, {
    variant: "primary"
  }, "Conhe\xE7a o laborat\xF3rio"), /*#__PURE__*/React.createElement(Button, {
    variant: "wa",
    href: WA,
    target: "_blank"
  }, /*#__PURE__*/React.createElement(WaIcon, null), "Tirar d\xFAvidas"))))));
}
function Produtos() {
  return /*#__PURE__*/React.createElement("section", {
    style: {
      background: "#fff",
      position: "relative",
      overflow: "hidden"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      top: "-10%",
      left: "30%",
      width: 500,
      height: 500,
      borderRadius: "50%",
      background: "radial-gradient(circle, rgba(152,241,255,0.5), transparent 70%)",
      filter: "blur(20px)",
      pointerEvents: "none"
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 1200,
      margin: "0 auto",
      padding: "var(--sec) 28px",
      position: "relative"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gap: 18,
      marginBottom: 44
    }
  }, /*#__PURE__*/React.createElement("h2", {
    style: {
      fontFamily: "var(--font-display)",
      fontWeight: 700,
      fontSize: "clamp(34px,4vw,52px)",
      lineHeight: 1,
      letterSpacing: "-0.03em",
      margin: 0,
      color: "var(--ink)"
    }
  }, "Quatro formatos. ", /*#__PURE__*/React.createElement("span", {
    style: {
      color: "var(--primary)"
    }
  }, "Uma \xFAnica \xE1gua.")), /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: "var(--font-sans)",
      fontSize: 20,
      lineHeight: 1.55,
      color: "var(--muted)",
      maxWidth: "54ch",
      margin: 0
    }
  }, "A pureza da Fonte Pirin\xE3 em embalagens pensadas para casa, trabalho, treino e onde mais precisar.")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "repeat(4,1fr)",
      gap: 20,
      gridAutoRows: "1fr"
    }
  }, PRODUTOS.map((p, i) => /*#__PURE__*/React.createElement(ProductCard, _extends({
    key: p.idx
  }, p, {
    floatDelay: i * 0.6
  })))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      justifyContent: "center",
      marginTop: 44
    }
  }, /*#__PURE__*/React.createElement(Button, {
    variant: "wa",
    href: WA,
    target: "_blank"
  }, /*#__PURE__*/React.createElement(WaIcon, null), "Fa\xE7a seu pedido no WhatsApp"))));
}
function Ambiental() {
  return /*#__PURE__*/React.createElement("section", {
    style: {
      position: "relative",
      overflow: "hidden",
      backgroundImage: "url('../../assets/photos/sede-aerea.png')",
      backgroundSize: "cover",
      backgroundPosition: "center"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      inset: 0,
      background: "linear-gradient(165deg,rgba(1,48,64,0.86),rgba(0,32,44,0.90))",
      pointerEvents: "none"
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      inset: 0,
      background: "radial-gradient(circle at 80% 20%,rgba(59,227,255,0.16),transparent 55%)",
      pointerEvents: "none"
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 1200,
      margin: "0 auto",
      padding: "var(--sec) 28px",
      position: "relative"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "1.2fr 0.8fr",
      gap: 40,
      alignItems: "center"
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(Eyebrow, {
    tone: "dark"
  }, "o lar do cocalito"), /*#__PURE__*/React.createElement("h2", {
    style: {
      fontFamily: "var(--font-display)",
      fontWeight: 700,
      fontSize: "clamp(34px,4vw,52px)",
      lineHeight: 1,
      letterSpacing: "-0.03em",
      margin: "12px 0 0",
      color: "#fff"
    }
  }, "A floresta cuida da \xE1gua que cuida ", /*#__PURE__*/React.createElement("span", {
    style: {
      color: "var(--accent)"
    }
  }, "da sua fam\xEDlia.")), /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: "var(--font-sans)",
      fontSize: 16,
      lineHeight: 1.65,
      color: "rgba(255,255,255,0.82)",
      marginTop: 20,
      maxWidth: "58ch"
    }
  }, "Nossa f\xE1brica est\xE1 integrada ao cora\xE7\xE3o da Mata dos Cocais, em uma \xE1rea de preserva\xE7\xE3o permanente. Essa localiza\xE7\xE3o funciona como uma barreira natural, mantendo a Fonte Pirin\xE3 totalmente isolada da interfer\xEAncia humana e da polui\xE7\xE3o urbana.")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      justifyContent: "center"
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: "../../assets/mascote/cocalito-pulando.png",
    alt: "Cocalito",
    style: {
      width: "100%",
      maxWidth: 360,
      objectFit: "contain",
      filter: "drop-shadow(0 24px 48px rgba(0,0,0,0.4))"
    }
  })))));
}
function SiteFooter() {
  return /*#__PURE__*/React.createElement("footer", {
    style: {
      background: "var(--grad-footer)",
      color: "#fff"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 1200,
      margin: "0 auto",
      padding: "48px 28px 32px",
      display: "grid",
      gridTemplateColumns: "1.4fr 1fr 1fr",
      gap: 32
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("img", {
    src: LOGO_WHITE,
    alt: "Cocais",
    style: {
      height: 34
    }
  }), /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: "var(--font-sans)",
      fontSize: 13.5,
      lineHeight: 1.6,
      color: "rgba(255,255,255,0.72)",
      maxWidth: "34ch",
      marginTop: 16
    }
  }, "A \xFAnica \xE1gua mineral da Ilha de S\xE3o Lu\xEDs sem adi\xE7\xE3o de sais. 100% natural, direto da Fonte Pirin\xE3."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 8,
      marginTop: 16
    }
  }, /*#__PURE__*/React.createElement(Badge, {
    tone: "dark"
  }, "desde 1996"), /*#__PURE__*/React.createElement(Badge, {
    tone: "dark"
  }, "grupo castro"))), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: "var(--font-mono)",
      fontSize: 10.5,
      letterSpacing: "0.12em",
      textTransform: "uppercase",
      color: "var(--accent)",
      marginBottom: 14
    }
  }, "Contato"), ["(98) 92003-3204", "@aguamineralcocais", "contato@cocaisbr.com"].map(l => /*#__PURE__*/React.createElement("div", {
    key: l,
    style: {
      fontFamily: "var(--font-sans)",
      fontSize: 14,
      color: "rgba(255,255,255,0.85)",
      padding: "5px 0"
    }
  }, l))), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: "var(--font-mono)",
      fontSize: 10.5,
      letterSpacing: "0.12em",
      textTransform: "uppercase",
      color: "var(--accent)",
      marginBottom: 14
    }
  }, "Endere\xE7o"), /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: "var(--font-sans)",
      fontSize: 13.5,
      lineHeight: 1.6,
      color: "rgba(255,255,255,0.85)",
      margin: 0
    }
  }, "Estrada Salinas N. 1, Matinha", /*#__PURE__*/React.createElement("br", null), "S\xE3o Jos\xE9 de Ribamar \u2014 MA", /*#__PURE__*/React.createElement("br", null), "Seg\u2013Sex, 08h\u201317h"))), /*#__PURE__*/React.createElement("div", {
    style: {
      borderTop: "1px solid rgba(255,255,255,0.12)",
      padding: "16px 28px",
      maxWidth: 1200,
      margin: "0 auto"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-mono)",
      fontSize: 11,
      color: "rgba(255,255,255,0.6)"
    }
  }, "\xC1gua Mineral Cocais \xA9 Uma empresa do Grupo Castro \u2022 2026")));
}
function HomePage() {
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(Hero, null), /*#__PURE__*/React.createElement(Marquee, {
    variant: "ink",
    items: ["água 100% natural", "sem adição de sais", "fonte pirinã", "envase mecanizado", "mata dos cocais"]
  }), /*#__PURE__*/React.createElement(Vitals, null), /*#__PURE__*/React.createElement(Origem, null), /*#__PURE__*/React.createElement(Marquee, {
    variant: "cyan",
    reverse: true,
    items: ["grupo castro", "selo fiscal sefaz", "classificação anm", "área de preservação", "desde 1996"]
  }), /*#__PURE__*/React.createElement(Produtos, null), /*#__PURE__*/React.createElement(Ambiental, null));
}
Object.assign(window, {
  SiteHeader,
  SiteFooter,
  HomePage
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/site/Site.jsx", error: String((e && e.message) || e) }); }

__ds_ns.Card = __ds_scope.Card;

__ds_ns.ProductCard = __ds_scope.ProductCard;

__ds_ns.StatCard = __ds_scope.StatCard;

__ds_ns.Badge = __ds_scope.Badge;

__ds_ns.Button = __ds_scope.Button;

__ds_ns.Eyebrow = __ds_scope.Eyebrow;

__ds_ns.Field = __ds_scope.Field;

__ds_ns.ContactBar = __ds_scope.ContactBar;

__ds_ns.Marquee = __ds_scope.Marquee;

})();
