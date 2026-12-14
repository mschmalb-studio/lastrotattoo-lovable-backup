import { createFileRoute } from "@tanstack/react-router";
import { useBrandContext } from "@/components/BrandProvider";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Diagnóstico de identidade visual" },
      { name: "description", content: "Conferência temporária das cores, fontes e imagens cadastradas no Sanity." },
      { property: "og:title", content: "Diagnóstico de identidade visual" },
      { property: "og:description", content: "Conferência temporária das cores, fontes e imagens cadastradas no Sanity." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: Index,
});

// Página técnica temporária; não contém seções do site definitivo.
function Index() {
  const { brand, error, isLoading, isMissing } = useBrandContext();
  const colors = [
    { label: "Primary · Fundo", value: brand.colorPrimary, className: "bg-primary" },
    { label: "Secondary · Textos", value: brand.colorSecondary, className: "bg-secondary" },
    { label: "Accent · Destaques", value: brand.colorAccent, className: "bg-accent" },
  ];
  const fonts = [
    { label: "Títulos", name: brand.fontHeading, className: "font-heading font-[var(--heading-weight)]" },
    { label: "Subtítulos", name: brand.fontSubheading, className: "font-subheading font-semibold" },
    { label: "Corpo", name: brand.fontBody, className: "font-body font-normal" },
  ];
  const images = [
    { label: "Logo principal", image: brand.logoMain },
    { label: "Logo secundária", image: brand.logoSecondary },
    { label: "Ícone principal", image: brand.iconMain },
    { label: "Ícone secundário", image: brand.iconSecondary },
  ];

  return (
    <main className="mx-auto min-h-screen max-w-5xl bg-primary px-5 py-10 text-secondary sm:px-10 sm:py-14">
      <p className="text-xs font-semibold uppercase tracking-widest">Diagnóstico temporário</p>
      <h1 className="mt-3 font-heading text-3xl font-[var(--heading-weight)] sm:text-4xl">Identidade visual</h1>
      <p className="mt-3 max-w-2xl text-sm">Conferência da fundação do projeto. Esta página será substituída pelo Header e pelo Hero.</p>
      {isLoading && <p role="status" className="mt-5 text-sm">Carregando identidade visual…</p>}
      {error ? <p role="alert" className="mt-5 border border-secondary/30 p-4 text-sm">{error}</p>
        : isMissing ? <p role="status" className="mt-5 text-sm">Identidade visual não cadastrada no Sanity. Os valores padrão estão em uso.</p>
        : !isLoading && <p role="status" className="mt-5 text-sm">Conexão com o Sanity confirmada.</p>}

      <h2 className="mt-10 font-subheading text-xl font-semibold">Cores</h2>
      <div className="mt-5 grid gap-6 sm:grid-cols-3">
        {colors.map((color) => <div key={color.label}>
          <div aria-label={color.label} className={`size-24 border border-secondary/30 ${color.className}`} />
          <p className="mt-3 text-sm font-semibold">{color.label}</p>
          <code className="mt-1 block text-sm">{color.value}</code>
        </div>)}
      </div>

      <h2 className="mt-10 font-subheading text-xl font-semibold">Fontes</h2>
      <div className="mt-5 space-y-6">
        {fonts.map((font) => <div key={font.label}>
          <p className="text-sm">{font.label} · {font.name}</p>
          <p className={`mt-2 text-xl sm:text-2xl ${font.className}`}>Uma frase de exemplo para conferir a fonte.</p>
        </div>)}
      </div>

      <h2 className="mt-10 font-subheading text-xl font-semibold">Logos e ícones</h2>
      <div className="mt-5 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {images.map(({ label, image }) => <figure key={label}>
          <div className="flex h-44 items-center justify-center border border-secondary/30 p-4">
            {image?.url ? <img src={image.url} alt={image.alt ?? ""} className="max-h-full max-w-full object-contain" />
              : <p className="text-sm">não cadastrado</p>}
          </div>
          <figcaption className="mt-3 text-sm">{label}</figcaption>
        </figure>)}
      </div>
    </main>
  );
}
