import React from "react";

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
export function Card({ pad = true, hover = false, children, className = "", style, ...rest }) {
  useStyles();
  const cls = [
    "cds-card",
    pad ? "cds-card--pad" : "cds-card--flush",
    hover ? "cds-card--hover" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");
  return (
    <div className={cls} style={style} {...rest}>
      {children}
    </div>
  );
}
