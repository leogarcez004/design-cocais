/* global React */
const { useState } = React;
const DS = window.CocaisDesignSystem_441152;
const { Button, Eyebrow, Badge, Card, ProductCard, StatCard, Marquee } = DS;

const WA = "https://wa.me/5598920033204";
const LOGO_WHITE = "../../assets/logos/logo-cocais-white.svg";
const LOGO = "../../assets/logos/logo-cocais.svg";

function WaIcon({ size = 16 }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" aria-hidden="true">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51l-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487 2.683 1.156 2.683.771 3.166.723.483-.048 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347Z" />
    </svg>
  );
}

const NAV = ["Início", "Pureza", "Revenda", "Trabalhe na Cocais", "Links & Contato"];

function SiteHeader({ active = "Início", onNav }) {
  return (
    <header style={{ position: "sticky", top: 0, zIndex: 40, background: "var(--primary)", borderBottom: "1px solid rgba(255,255,255,0.12)" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 28px", display: "flex", alignItems: "center", justifyContent: "space-between", height: 68 }}>
        <img src={LOGO_WHITE} alt="Cocais" style={{ height: 30, width: "auto", display: "block" }} />
        <nav style={{ display: "flex", alignItems: "center", gap: 28 }}>
          {NAV.map((n) => (
            <button key={n} onClick={() => onNav && onNav(n)} style={{
              background: "none", border: "none", cursor: "pointer", padding: "8px 2px",
              fontFamily: "var(--font-sans)", fontWeight: 550, fontSize: 14, letterSpacing: "-0.01em",
              color: active === n ? "var(--accent)" : "#fff", transition: "color .15s var(--ease)",
            }}>{n}</button>
          ))}
        </nav>
        <Button variant="wa" size="sm" href={WA} target="_blank"><WaIcon />Pedir no WhatsApp</Button>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section style={{ background: "#fff", position: "relative", overflow: "hidden" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "clamp(20px,9vw,24px) 28px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1.05fr", gap: 20, alignItems: "center" }}>
          <div>
            <Eyebrow tick>Fonte Pirinã · São Luís — MA</Eyebrow>
            <h1 style={{ fontFamily: "var(--font-display)", fontWeight: 700, letterSpacing: "-0.035em", lineHeight: 0.95, fontSize: "clamp(40px,5vw,66px)", margin: "18px 0 0", color: "var(--ink)" }}>
              <span style={{ color: "var(--primary)" }}>água pura e</span> sem<br />adição <span style={{ color: "var(--secondary)" }}>de sais!</span>
            </h1>
            <p style={{ fontFamily: "var(--font-sans)", fontSize: 20, lineHeight: 1.55, color: "var(--muted)", maxWidth: "44ch", marginTop: 22 }}>
              A única água da Ilha 100% natural. Direto da Fonte Pirinã para o seu consumo!
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 12, marginTop: 30 }}>
              <Button variant="wa" href={WA} target="_blank"><WaIcon />Faça seu pedido</Button>
              <Button variant="ghost" style={{ backgroundColor: "#d8f6ff" }}>Conheça nossa qualidade</Button>
            </div>
          </div>
          <div style={{ display: "flex", justifyContent: "center" }}>
            <img src="../../assets/mascote/cocalito-surpreso.png" alt="Cocalito" style={{ width: "100%", maxWidth: 380, objectFit: "contain", filter: "drop-shadow(0 24px 48px rgba(0,41,56,0.18))" }} />
          </div>
        </div>
      </div>
    </section>
  );
}

const PRODUTOS = [
  { idx: "01", nome: "Pet 350ml", tamanho: "350ml", descricao: "Para lancheiras, eventos e reuniões. A Fonte Pirinã em formato que cabe em qualquer lugar.", img: "../../assets/products/pet-350ml-cut.png" },
  { idx: "02", nome: "Pet 510ml", tamanho: "510ml", descricao: "Sua dose de saúde para o treino ou para o dia a dia no calor da Ilha.", img: "../../assets/products/pet-510ml-cut.png" },
  { idx: "03", nome: "Pet 1,5L", tamanho: "1,5 litros", descricao: "Para almoços em família ou passeios. A leveza da fonte para compartilhar.", img: "../../assets/products/pet-1500ml-cut.png" },
  { idx: "04", nome: "Garrafão", tamanho: "20 litros", descricao: "O preferido das casas e empresas de São Luís. Saúde em grande quantidade.", img: "../../assets/products/garrafao-20l-cut.png" },
];

function Vitals() {
  const cards = [
    { v: "5,25", l: "pH na fonte", n: "ligeiramente ácida & leve" },
    { v: "ZERO", l: "sais adicionados", n: "como a natureza entrega" },
    { v: "100%", l: "envase mecanizado", n: "sem contato humano" },
    { v: "+30", l: "anos na Ilha", n: "operando desde 1996" },
  ];
  return (
    <section style={{ background: "oklch(0.93 0 0)" }}>
      <div style={{ maxWidth: 1080, margin: "0 auto", padding: "clamp(40px,8vw,56px) 28px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 24 }}>
          {cards.map((c) => <StatCard key={c.l} value={c.v} label={c.l} note={c.n} />)}
        </div>
      </div>
    </section>
  );
}

function Origem() {
  return (
    <section style={{ background: "var(--page)" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "var(--sec) 28px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "0.95fr 1.05fr", gap: 44, alignItems: "center" }}>
          <div style={{ aspectRatio: "1/1", borderRadius: 24, border: "1px solid var(--rule)", boxShadow: "var(--sh-card)", background: "var(--grad-water)", display: "flex", alignItems: "flex-end", justifyContent: "center", overflow: "hidden", position: "relative" }}>
            <div style={{ position: "absolute", inset: 0, background: "radial-gradient(circle at 70% 25%, rgba(59,227,255,0.35), transparent 55%)" }} />
            <img src="../../assets/products/garrafao-20l-cut.png" alt="Garrafão Cocais 20L" style={{ height: "86%", objectFit: "contain", position: "relative", filter: "drop-shadow(0 20px 40px rgba(0,41,56,0.25))" }} />
          </div>
          <div>
            <h2 style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: "clamp(34px,4vw,52px)", lineHeight: 1, letterSpacing: "-0.03em", margin: 0, color: "var(--ink)" }}>
              Brotada na mata, envasada <span style={{ color: "var(--primary)" }}>sem a mão humana</span>
            </h2>
            <p style={{ fontFamily: "var(--font-sans)", fontSize: 16, lineHeight: 1.65, color: "var(--muted)", marginTop: 20, maxWidth: "54ch" }}>
              Nossa extração ocorre na Fonte Pirinã, em São José de Ribamar, dentro de uma área de preservação permanente da Mata dos Cocais. Diferente da concorrência, que muitas vezes vende "água adicionada", o nosso envase é 100% natural de fonte — somos a única água mineral da Ilha de São Luís sem adição de sais.
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 12, marginTop: 28 }}>
              <Button variant="primary">Conheça o laboratório</Button>
              <Button variant="wa" href={WA} target="_blank"><WaIcon />Tirar dúvidas</Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Produtos() {
  return (
    <section style={{ background: "#fff", position: "relative", overflow: "hidden" }}>
      <div style={{ position: "absolute", top: "-10%", left: "30%", width: 500, height: 500, borderRadius: "50%", background: "radial-gradient(circle, rgba(152,241,255,0.5), transparent 70%)", filter: "blur(20px)", pointerEvents: "none" }} />
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "var(--sec) 28px", position: "relative" }}>
        <div style={{ display: "grid", gap: 18, marginBottom: 44 }}>
          <h2 style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: "clamp(34px,4vw,52px)", lineHeight: 1, letterSpacing: "-0.03em", margin: 0, color: "var(--ink)" }}>
            Quatro formatos. <span style={{ color: "var(--primary)" }}>Uma única água.</span>
          </h2>
          <p style={{ fontFamily: "var(--font-sans)", fontSize: 20, lineHeight: 1.55, color: "var(--muted)", maxWidth: "54ch", margin: 0 }}>
            A pureza da Fonte Pirinã em embalagens pensadas para casa, trabalho, treino e onde mais precisar.
          </p>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 20, gridAutoRows: "1fr" }}>
          {PRODUTOS.map((p, i) => <ProductCard key={p.idx} {...p} floatDelay={i * 0.6} />)}
        </div>
        <div style={{ display: "flex", justifyContent: "center", marginTop: 44 }}>
          <Button variant="wa" href={WA} target="_blank"><WaIcon />Faça seu pedido no WhatsApp</Button>
        </div>
      </div>
    </section>
  );
}

function Ambiental() {
  return (
    <section style={{ position: "relative", overflow: "hidden", backgroundImage: "url('../../assets/photos/sede-aerea.png')", backgroundSize: "cover", backgroundPosition: "center" }}>
      <div style={{ position: "absolute", inset: 0, background: "linear-gradient(165deg,rgba(1,48,64,0.86),rgba(0,32,44,0.90))", pointerEvents: "none" }} />
      <div style={{ position: "absolute", inset: 0, background: "radial-gradient(circle at 80% 20%,rgba(59,227,255,0.16),transparent 55%)", pointerEvents: "none" }} />
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "var(--sec) 28px", position: "relative" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1.2fr 0.8fr", gap: 40, alignItems: "center" }}>
          <div>
            <Eyebrow tone="dark">o lar do cocalito</Eyebrow>
            <h2 style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: "clamp(34px,4vw,52px)", lineHeight: 1, letterSpacing: "-0.03em", margin: "12px 0 0", color: "#fff" }}>
              A floresta cuida da água que cuida <span style={{ color: "var(--accent)" }}>da sua família.</span>
            </h2>
            <p style={{ fontFamily: "var(--font-sans)", fontSize: 16, lineHeight: 1.65, color: "rgba(255,255,255,0.82)", marginTop: 20, maxWidth: "58ch" }}>
              Nossa fábrica está integrada ao coração da Mata dos Cocais, em uma área de preservação permanente. Essa localização funciona como uma barreira natural, mantendo a Fonte Pirinã totalmente isolada da interferência humana e da poluição urbana.
            </p>
          </div>
          <div style={{ display: "flex", justifyContent: "center" }}>
            <img src="../../assets/mascote/cocalito-pulando.png" alt="Cocalito" style={{ width: "100%", maxWidth: 360, objectFit: "contain", filter: "drop-shadow(0 24px 48px rgba(0,0,0,0.4))" }} />
          </div>
        </div>
      </div>
    </section>
  );
}

function SiteFooter() {
  return (
    <footer style={{ background: "var(--grad-footer)", color: "#fff" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "48px 28px 32px", display: "grid", gridTemplateColumns: "1.4fr 1fr 1fr", gap: 32 }}>
        <div>
          <img src={LOGO_WHITE} alt="Cocais" style={{ height: 34 }} />
          <p style={{ fontFamily: "var(--font-sans)", fontSize: 13.5, lineHeight: 1.6, color: "rgba(255,255,255,0.72)", maxWidth: "34ch", marginTop: 16 }}>
            A única água mineral da Ilha de São Luís sem adição de sais. 100% natural, direto da Fonte Pirinã.
          </p>
          <div style={{ display: "flex", gap: 8, marginTop: 16 }}>
            <Badge tone="dark">desde 1996</Badge>
            <Badge tone="dark">grupo castro</Badge>
          </div>
        </div>
        <div>
          <div style={{ fontFamily: "var(--font-mono)", fontSize: 10.5, letterSpacing: "0.12em", textTransform: "uppercase", color: "var(--accent)", marginBottom: 14 }}>Contato</div>
          {["(98) 92003-3204", "@aguamineralcocais", "contato@cocaisbr.com"].map((l) => (
            <div key={l} style={{ fontFamily: "var(--font-sans)", fontSize: 14, color: "rgba(255,255,255,0.85)", padding: "5px 0" }}>{l}</div>
          ))}
        </div>
        <div>
          <div style={{ fontFamily: "var(--font-mono)", fontSize: 10.5, letterSpacing: "0.12em", textTransform: "uppercase", color: "var(--accent)", marginBottom: 14 }}>Endereço</div>
          <p style={{ fontFamily: "var(--font-sans)", fontSize: 13.5, lineHeight: 1.6, color: "rgba(255,255,255,0.85)", margin: 0 }}>
            Estrada Salinas N. 1, Matinha<br />São José de Ribamar — MA<br />Seg–Sex, 08h–17h
          </p>
        </div>
      </div>
      <div style={{ borderTop: "1px solid rgba(255,255,255,0.12)", padding: "16px 28px", maxWidth: 1200, margin: "0 auto" }}>
        <span style={{ fontFamily: "var(--font-mono)", fontSize: 11, color: "rgba(255,255,255,0.6)" }}>Água Mineral Cocais © Uma empresa do Grupo Castro • 2026</span>
      </div>
    </footer>
  );
}

function HomePage() {
  return (
    <>
      <Hero />
      <Marquee variant="ink" items={["água 100% natural", "sem adição de sais", "fonte pirinã", "envase mecanizado", "mata dos cocais"]} />
      <Vitals />
      <Origem />
      <Marquee variant="cyan" reverse items={["grupo castro", "selo fiscal sefaz", "classificação anm", "área de preservação", "desde 1996"]} />
      <Produtos />
      <Ambiental />
    </>
  );
}

Object.assign(window, { SiteHeader, SiteFooter, HomePage });
