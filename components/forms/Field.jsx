import React from "react";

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
export function Field({ label, as = "input", hint, error, id, options, className = "", children, ...rest }) {
  useStyles();
  const fieldId = id || (label ? `f-${String(label).toLowerCase().replace(/\s+/g, "-")}` : undefined);
  const Control = as === "textarea" ? "textarea" : as === "select" ? "select" : "input";
  return (
    <label className={["cds-field", className].filter(Boolean).join(" ")} htmlFor={fieldId}>
      {label && <span className="cds-field__label">{label}</span>}
      <Control id={fieldId} className="cds-field__control" {...rest}>
        {as === "select"
          ? options
            ? options.map((o) => (
                <option key={o.value ?? o} value={o.value ?? o}>
                  {o.label ?? o}
                </option>
              ))
            : children
          : undefined}
      </Control>
      {error ? <p className="cds-field__error">{error}</p> : hint ? <p className="cds-field__hint">{hint}</p> : null}
    </label>
  );
}
