import Image from "next/image";
import {
  ArrowUpRight,
  BadgeCheck,
  Building2,
  Gem,
  KeyRound,
  MapPinned,
  MoveRight,
  ShieldCheck,
  Sparkles
} from "lucide-react";

const featuredProperties = [
  {
    name: "Casa Horizonte",
    location: "Florais dos Lagos",
    price: "R$ 8,9 mi",
    area: "720 m2",
    code: "NP-01",
    descriptor: "Casa linear com jardim interno, pedra natural e luz norte.",
    image:
      "https://images.unsplash.com/photo-1600607688969-a5bfcd646154?auto=format&fit=crop&w=1200&q=90"
  },
  {
    name: "Residencia Lume",
    location: "Condominio Primor",
    price: "R$ 12,4 mi",
    area: "940 m2",
    code: "NP-02",
    descriptor: "Arquitetura monolitica, area gourmet e piscina com borda silenciosa.",
    image:
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1200&q=90"
  },
  {
    name: "Penthouse Aura",
    location: "Duque de Caxias",
    price: "R$ 6,7 mi",
    area: "430 m2",
    code: "NP-03",
    descriptor: "Penthouse suspensa com vista aberta, marcenaria fina e planta fluida.",
    image:
      "https://images.unsplash.com/photo-1600210491892-03d54c0aaf87?auto=format&fit=crop&w=1200&q=90"
  }
];

const advantages = [
  {
    icon: Gem,
    title: "Curadoria rara",
    text: "Apenas ativos com arquitetura, localizacao e liquidez acima da media."
  },
  {
    icon: ShieldCheck,
    title: "Discricao absoluta",
    text: "Processos confidenciais para compradores, investidores e familias."
  },
  {
    icon: MapPinned,
    title: "Inteligencia local",
    text: "Leitura precisa dos melhores eixos de valorizacao do Norte."
  },
  {
    icon: KeyRound,
    title: "Negociacao senior",
    text: "Acompanhamento estrategico do primeiro interesse ao pos-venda."
  }
];

const gallery = [
  "https://images.unsplash.com/photo-1600566752355-35792bedcfea?auto=format&fit=crop&w=1000&q=90",
  "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1000&q=90",
  "https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=1000&q=90",
  "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1000&q=90"
];

const testimonials = [
  {
    quote: "A compra foi precisa, silenciosa e impecavel. Pareceu uma consultoria de patrimonio.",
    name: "Marina A.",
    role: "Empresaria"
  },
  {
    quote: "Eles entendem o ativo antes de vender o imovel. Esse foi o diferencial.",
    name: "Roberto C.",
    role: "Investidor"
  }
];

export default function Home() {
  return (
    <main className="editorial-grid overflow-hidden bg-porcelain text-ink">
      <section className="cinematic-frame noise relative min-h-screen px-5 py-6 text-white sm:px-8 lg:px-12">
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=2200&q=95"
            alt="Residencia contemporanea de alto padrao"
            fill
            priority
            className="animate-scaleIn object-cover"
            sizes="100vw"
          />
          <div className="image-vignette absolute inset-0" />
        </div>

        <nav className="relative z-10 mx-auto flex max-w-[1500px] items-center justify-between border-b border-white/12 pb-6 pt-5">
          <a href="#" className="text-[13px] font-semibold uppercase tracking-[0.34em]">
            Norte Prime
          </a>
          <div className="hidden items-center gap-10 text-[11px] uppercase tracking-[0.28em] text-white/66 md:flex">
            <a href="#imoveis" className="transition hover:text-white">
              Imoveis
            </a>
            <a href="#experiencia" className="transition hover:text-white">
              Experiencia
            </a>
            <a href="#contato" className="transition hover:text-white">
              Contato
            </a>
          </div>
          <a
            href="#contato"
            className="group hidden h-12 w-12 items-center justify-center rounded-full border border-white/25 bg-white/8 backdrop-blur-md transition duration-500 hover:border-champagne hover:bg-champagne hover:text-ink md:inline-flex"
            aria-label="Falar com especialista"
          >
            <ArrowUpRight size={18} className="transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
          <details className="mobile-menu group relative md:hidden">
            <summary
              className="flex h-12 w-12 cursor-pointer items-center justify-center rounded-full border border-white/25 bg-white/8 backdrop-blur-md"
              aria-label="Abrir menu"
            >
              <span className="flex w-4 flex-col gap-1.5">
                <span className="h-px w-full bg-white transition group-open:translate-y-[3px] group-open:rotate-45" />
                <span className="h-px w-full bg-white transition group-open:-translate-y-[4px] group-open:-rotate-45" />
              </span>
            </summary>
            <div className="absolute right-0 top-16 w-[min(78vw,300px)] border border-white/15 bg-ink/82 p-6 text-right shadow-deep backdrop-blur-xl">
              <div className="flex flex-col gap-5 text-[11px] uppercase tracking-[0.28em] text-white/74">
                <a href="#imoveis" className="transition hover:text-white">
                  Imoveis
                </a>
                <a href="#experiencia" className="transition hover:text-white">
                  Experiencia
                </a>
                <a href="#contato" className="transition hover:text-white">
                  Contato
                </a>
              </div>
            </div>
          </details>
        </nav>

        <div className="relative z-10 mx-auto flex min-h-[calc(100vh-116px)] max-w-[1500px] flex-col justify-end pb-16 pt-32 sm:pb-20 lg:pb-24 lg:pt-40">
          <div className="max-w-6xl reveal-up">
            <p className="mb-8 inline-flex items-center gap-4 text-[11px] font-semibold uppercase tracking-[0.34em] text-white/72">
              <span className="h-px w-16 bg-champagne" />
              Alto padrao no Norte
            </p>
            <h1 className="max-w-6xl text-balance text-[clamp(4.4rem,13.2vw,13.75rem)] font-semibold leading-[0.78] tracking-[-0.075em]">
              Norte Prime Imoveis
            </h1>
          </div>

          <div className="mt-14 grid gap-10 border-t border-white/12 pt-8 md:grid-cols-[1.1fr_0.9fr] lg:mt-20">
            <p className="max-w-2xl text-xl leading-9 text-white/78 sm:text-2xl sm:leading-10">
              Curadoria privada para residencias raras, coberturas iconicas e investimentos
              imobiliarios de alta performance.
            </p>
            <div className="grid grid-cols-1 gap-5 text-white sm:grid-cols-3 md:gap-3">
              {["R$ 420 mi", "84", "12 anos"].map((item, index) => (
                <div key={item} className="border-l border-white/14 pl-5">
                  <p className="text-3xl font-semibold tracking-[-0.055em] sm:text-4xl">{item}</p>
                  <p className="mt-3 text-[10px] uppercase tracking-[0.24em] text-white/50">
                    {index === 0 ? "em portfolio" : index === 1 ? "ativos prime" : "expertise"}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="imoveis" className="px-5 py-32 sm:px-8 lg:px-12 lg:py-44">
        <div className="mx-auto max-w-[1500px]">
          <div className="mb-20 grid gap-12 md:grid-cols-[0.95fr_1.05fr] md:items-end lg:mb-24">
            <div>
              <p className="hairline-label mb-7">Portfolio privado</p>
              <h2 className="max-w-4xl text-balance text-5xl font-semibold leading-[0.88] tracking-[-0.06em] text-ink sm:text-7xl lg:text-8xl">
                Imoveis que parecem fora do mercado.
              </h2>
            </div>
            <p className="max-w-xl text-xl leading-9 text-graphite/64 md:justify-self-end">
              Cada selecao passa por arquitetura, implantacao, vizinhanca, luz natural e
              potencial de valorizacao.
            </p>
          </div>

          <div className="grid gap-6 lg:grid-cols-3">
            {featuredProperties.map((property, index) => (
              <article
                key={property.name}
                className="luxury-card group relative min-h-[560px] overflow-hidden bg-ink shadow-editorial transition duration-700 hover:-translate-y-2 lg:min-h-[680px]"
                style={{ animationDelay: `${index * 120}ms` }}
              >
                <Image
                  src={property.image}
                  alt={property.name}
                  fill
                  className="object-cover transition duration-[1400ms] ease-out group-hover:scale-105"
                  sizes="(min-width: 1024px) 33vw, 100vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/34 to-transparent" />
                <div className="absolute inset-x-0 top-0 z-10 flex items-center justify-between p-7 text-[10px] uppercase tracking-[0.28em] text-white/62">
                  <span>{property.code}</span>
                  <span>Exclusivo</span>
                </div>
                <div className="absolute inset-x-0 bottom-0 z-10 p-7 text-white sm:p-8">
                  <div className="mb-6 flex items-center justify-between border-b border-white/16 pb-5 text-[10px] uppercase tracking-[0.24em] text-white/60">
                    <span>{property.location}</span>
                    <span>{property.area}</span>
                  </div>
                  <h3 className="text-4xl font-semibold tracking-[-0.055em]">{property.name}</h3>
                  <p className="mt-4 max-w-sm text-sm leading-6 text-white/60">{property.descriptor}</p>
                  <div className="mt-8 flex items-center justify-between">
                    <p className="text-2xl font-medium tracking-[-0.04em] text-champagne">{property.price}</p>
                    <span className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-white/20 bg-white/10 backdrop-blur-md transition group-hover:border-champagne group-hover:bg-champagne group-hover:text-ink">
                      <ArrowUpRight size={16} />
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 pb-32 sm:px-8 lg:px-12 lg:pb-44">
        <div className="mx-auto max-w-[1500px] border-y border-graphite/10 py-20 lg:py-28">
          <div className="mb-16 grid gap-8 lg:grid-cols-[0.7fr_1.3fr]">
            <p className="hairline-label">Diferenciais</p>
            <h2 className="max-w-5xl text-balance text-4xl font-semibold leading-[0.95] tracking-[-0.055em] text-ink sm:text-6xl">
              Uma operacao desenhada para quem compra tempo, privacidade e patrimonio.
            </h2>
          </div>
          <div className="grid gap-px overflow-hidden bg-graphite/10 md:grid-cols-4">
            {advantages.map((item) => (
              <div key={item.title} className="group bg-porcelain p-8 transition duration-500 hover:bg-linen lg:p-10">
                <item.icon className="mb-12 text-champagne transition duration-500 group-hover:-translate-y-1" size={30} strokeWidth={1.3} />
                <h3 className="text-2xl font-semibold tracking-[-0.045em] text-ink">{item.title}</h3>
                <p className="mt-5 max-w-xs leading-7 text-graphite/62">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-ink px-5 py-32 text-white sm:px-8 lg:px-12 lg:py-44">
        <div className="mx-auto max-w-[1500px]">
          <div className="mb-20 flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
            <h2 className="max-w-4xl text-balance text-5xl font-semibold leading-[0.88] tracking-[-0.06em] sm:text-7xl lg:text-8xl">
              Galeria com olhar editorial.
            </h2>
            <p className="max-w-md text-xl leading-9 text-white/58">
              Ambientes escolhidos pela atmosfera, materia e proporcao.
            </p>
          </div>

          <div className="grid auto-rows-[320px] gap-4 md:grid-cols-4 md:auto-rows-[390px] lg:gap-6">
            {gallery.map((image, index) => (
              <div
                key={image}
                className={`group relative overflow-hidden bg-white/5 ${
                  index === 0 ? "md:col-span-2 md:row-span-2" : index === 3 ? "md:col-span-2" : ""
                }`}
              >
                <Image
                  src={image}
                  alt="Ambiente sofisticado de alto padrao"
                  fill
                  className="object-cover transition duration-[1400ms] ease-out group-hover:scale-105"
                  sizes="(min-width: 768px) 50vw, 100vw"
                />
                <div className="absolute inset-0 border border-white/10" />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="experiencia" className="px-5 py-32 sm:px-8 lg:px-12 lg:py-44">
        <div className="mx-auto grid max-w-[1500px] gap-16 lg:grid-cols-[0.92fr_1.08fr] lg:items-center">
          <div className="relative min-h-[560px] overflow-hidden shadow-deep sm:min-h-[720px]">
            <Image
              src="https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1400&q=90"
              alt="Arquitetura residencial premium"
              fill
              className="object-cover"
              sizes="(min-width: 1024px) 48vw, 100vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/68 via-ink/8 to-transparent" />
            <div className="absolute bottom-8 left-8 right-8 flex items-center justify-between border-t border-white/18 pt-6 text-white">
              <span className="text-[10px] uppercase tracking-[0.28em] text-white/60">Private advisory</span>
              <BadgeCheck className="text-champagne" size={24} />
            </div>
          </div>

          <div className="lg:pl-20">
            <p className="hairline-label mb-7">Experiencia imobiliaria</p>
            <h2 className="max-w-4xl text-balance text-5xl font-semibold leading-[0.9] tracking-[-0.06em] text-ink sm:text-7xl lg:text-8xl">
              Precisao de mercado com sensibilidade estetica.
            </h2>
            <p className="mt-10 max-w-2xl text-xl leading-9 text-graphite/64">
              Da primeira conversa ao fechamento, a Norte Prime transforma busca em estrategia:
              menos ruido, mais clareza, melhor ativo.
            </p>

            <div className="mt-16 space-y-0 border-b border-graphite/10">
              {["Diagnostico patrimonial", "Busca off-market", "Negociacao e fechamento"].map((step, index) => (
                <div key={step} className="group flex items-center justify-between gap-6 border-t border-graphite/10 py-7">
                  <div className="flex items-center gap-6">
                    <span className="text-sm text-champagne">0{index + 1}</span>
                    <p className="text-2xl font-medium tracking-[-0.04em] sm:text-3xl">{step}</p>
                  </div>
                  <ArrowUpRight className="text-graphite/32 transition group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-champagne" size={20} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="px-5 pb-32 sm:px-8 lg:px-12 lg:pb-44">
        <div className="mx-auto max-w-[1500px]">
          <div className="section-line h-px w-full" />
          <div className="grid gap-12 py-24 lg:grid-cols-[0.68fr_1.32fr] lg:py-32">
            <div>
              <Sparkles className="mb-8 text-champagne" size={30} strokeWidth={1.35} />
              <h2 className="max-w-md text-5xl font-semibold leading-[0.95] tracking-[-0.06em] text-ink">Clientes discretos. Decisoes grandes.</h2>
            </div>
            <div className="grid gap-6 md:grid-cols-2">
              {testimonials.map((testimonial) => (
                <figure key={testimonial.name} className="bg-linen p-9 shadow-soft ring-1 ring-graphite/10 transition duration-500 hover:-translate-y-1 hover:bg-porcelain sm:p-12">
                  <blockquote className="text-3xl font-medium leading-tight tracking-[-0.05em] text-ink">
                    "{testimonial.quote}"
                  </blockquote>
                  <figcaption className="mt-14 text-[11px] uppercase tracking-[0.24em] text-graphite/54">
                    {testimonial.name} / {testimonial.role}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
          <div className="section-line h-px w-full" />
        </div>
      </section>

      <section id="contato" className="px-5 pb-5 sm:px-8 lg:px-12">
        <div className="cinematic-frame relative min-h-[700px] overflow-hidden bg-ink px-6 py-20 text-white shadow-deep sm:px-12 lg:min-h-[820px] lg:px-20">
          <Image
            src="https://images.unsplash.com/photo-1600607688066-890987f18a86?auto=format&fit=crop&w=1800&q=90"
            alt="Interior premium com design sofisticado"
            fill
            className="object-cover opacity-48"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/80 to-ink/18" />
          <div className="relative z-10 flex min-h-[560px] max-w-5xl flex-col justify-between lg:min-h-[680px]">
            <Building2 className="text-champagne" size={34} strokeWidth={1.3} />
            <div>
              <p className="hairline-label mb-8">Atendimento privado</p>
              <h2 className="text-balance text-5xl font-semibold leading-[0.86] tracking-[-0.065em] sm:text-7xl lg:text-9xl">
                Encontre o proximo endereco raro.
              </h2>
              <a
                href="mailto:contato@norteprime.com.br"
                className="mt-12 inline-flex items-center gap-5 border-b border-champagne pb-4 text-[12px] font-semibold uppercase tracking-[0.24em] text-white transition duration-500 hover:text-champagne"
              >
                Agendar curadoria
                <MoveRight size={18} />
              </a>
            </div>
          </div>
        </div>
      </section>

      <footer className="px-5 py-14 sm:px-8 lg:px-12">
        <div className="mx-auto grid max-w-[1500px] gap-10 text-sm text-graphite/58 md:grid-cols-3">
          <p className="font-semibold uppercase tracking-[0.28em] text-ink">Norte Prime Imoveis</p>
          <p className="max-w-sm">Curadoria imobiliaria de alto padrao para clientes que valorizam tempo, estetica e patrimonio.</p>
          <div className="flex flex-wrap gap-6 md:justify-end">
            <a href="#" className="transition hover:text-ink">
              Instagram
            </a>
            <a href="#" className="transition hover:text-ink">
              LinkedIn
            </a>
            <a href="mailto:contato@norteprime.com.br" className="transition hover:text-ink">
              E-mail
            </a>
          </div>
        </div>
      </footer>
    </main>
  );
}
