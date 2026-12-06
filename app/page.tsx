
import { supabase } from "@/lib/supabase";

const iconosCategorias: Record<string, string> = {
  desayunos: "🍳",
  "platos-tipicos": "🍲",
  postres: "🍰",
  bebidas: "🥤",
};

export default async function Home() {
  const [
    { data: recetasData, error: recetasError },
    { data: categoriasData, error: categoriasError },
  ] = await Promise.all([
    supabase.from("recetas").select("*").order("id").limit(6),
    supabase.from("categorias").select("*").order("id"),
  ]);

  if (recetasError || categoriasError) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#fffaf3] px-6">
        <div className="max-w-xl rounded-2xl bg-white p-8 text-center shadow">
          <h1 className="text-2xl font-black text-[#a34324]">
            No se pudieron cargar los datos
          </h1>
          <p className="mt-4 text-gray-600">
            Verifica la conexión con Supabase y los permisos de lectura de las tablas.
          </p>
        </div>
      </main>
    );
  }

  const categorias = (categoriasData ?? []).map((categoria) => ({
    ...categoria,
    icono: iconosCategorias[categoria.slug] ?? "🍽️",
  }));

  const recetas = (recetasData ?? []).map((receta) => ({
    ...receta,
    categoria:
      categoriasData?.find(
        (categoria) => categoria.id === receta.categoria_id
      )?.nombre ?? "Tradición",
  }));

  return (
    <main className="min-h-screen bg-[#fffaf3] text-[#30251e]">
      <header className="sticky top-0 z-50 border-b border-orange-100 bg-[#fffaf3]/95 backdrop-blur">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <a href="/" className="text-2xl font-black tracking-tight text-[#a34324]">
            Sabores<span className="text-[#e69a38]">SV.</span>
          </a>

          <div className="hidden items-center gap-8 text-sm font-semibold md:flex">
            <a href="#inicio" className="hover:text-[#c45c30]">Inicio</a>
            <a href="#categorias" className="hover:text-[#c45c30]">Categorías</a>
            <a href="#recetas" className="hover:text-[#c45c30]">Recetas</a>
            <a href="#nosotros" className="hover:text-[#c45c30]">Nosotros</a>
          </div>

          <a
            href="#recetas"
            className="rounded-full bg-[#a34324] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#7f321b]"
          >
            Explorar recetas
          </a>
        </nav>
      </header>

      <section
        id="inicio"
        className="relative flex min-h-[570px] items-center overflow-hidden bg-cover bg-center"
        style={{
          backgroundImage:
            "linear-gradient(90deg, rgba(35,20,12,0.88), rgba(35,20,12,0.25)), url('https://images.unsplash.com/photo-1547592180-85f173990554?w=1800&q=90')",
        }}
      >
        <div className="mx-auto w-full max-w-7xl px-6 py-24">
          <div className="max-w-2xl">
            <span className="inline-block rounded-full border border-white/40 px-4 py-2 text-sm font-semibold text-orange-200">
              🇸🇻 Gastronomía salvadoreña
            </span>

            <h1 className="mt-7 text-5xl font-black leading-tight text-white md:text-7xl">
              El sabor de nuestra tierra en cada receta.
            </h1>

            <p className="mt-6 max-w-xl text-lg leading-8 text-orange-50">
              Descubre los sabores, ingredientes y tradiciones que hacen
              única a la cocina de El Salvador.
            </p>

            <a
              href="#recetas"
              className="mt-9 inline-block rounded-full bg-[#e69a38] px-8 py-4 font-bold text-white transition hover:bg-[#c47a20]"
            >
              Descubrir recetas →
            </a>
          </div>
        </div>
      </section>

      <section id="categorias" className="mx-auto max-w-7xl px-6 py-20">
        <div className="text-center">
          <span className="text-sm font-bold uppercase tracking-[0.2em] text-[#c45c30]">
            Explora nuestros sabores
          </span>
          <h2 className="mt-3 text-3xl font-black md:text-4xl">
            Categorías gastronómicas
          </h2>
          <p className="mt-3 text-gray-600">
            Encuentra tus platillos favoritos.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-2 gap-5 md:grid-cols-4">
          {categorias.map((categoria) => (
            <a
              key={categoria.slug}
              href={`/categorias/${categoria.slug}`}
              className="rounded-2xl border border-orange-100 bg-white p-8 text-center shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
            >
              <span className="text-5xl">{categoria.icono}</span>
              <h3 className="mt-4 font-bold">{categoria.nombre}</h3>
              <p className="mt-2 text-sm text-[#c45c30]">Ver categoría →</p>
            </a>
          ))}
        </div>
      </section>

      <section id="recetas" className="bg-[#f7eee3] px-6 py-20">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <span className="text-sm font-bold uppercase tracking-[0.2em] text-[#c45c30]">
                Nuestra selección
              </span>
              <h2 className="mt-3 text-3xl font-black md:text-4xl">
                Recetas destacadas
              </h2>
              <p className="mt-3 text-gray-600">
                Conoce algunos de los sabores más representativos de nuestro país.
              </p>
            </div>
            <span className="font-bold text-[#a34324]">
              Hecho con tradición ❤️
            </span>
          </div>

          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {recetas.map((receta) => (
              <article
                key={receta.slug}
                className="overflow-hidden rounded-3xl bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
              >
                <div
                  className="h-60 bg-cover bg-center"
                  role="img"
                  aria-label={receta.nombre}
                  style={{ backgroundImage: `url('${receta.imagen}')` }}
                />

                <div className="p-6">
                  <span className="rounded-full bg-orange-100 px-3 py-1 text-xs font-bold text-[#a34324]">
                    {receta.categoria}
                  </span>

                  <h3 className="mt-4 text-xl font-black">
                    {receta.nombre}
                  </h3>

                  <p className="mt-3 min-h-14 text-sm leading-6 text-gray-600">
                    {receta.descripcion}
                  </p>

                  <div className="mt-5 flex items-center justify-between border-t border-gray-100 pt-4">
                    <span className="text-sm text-gray-500">
                      ⏱ {receta.tiempo}
                    </span>
                    <a
                      href={`/recetas/${receta.slug}`}
                      className="font-bold text-[#a34324] hover:underline"
                    >
                      Ver receta →
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="nosotros" className="mx-auto max-w-5xl px-6 py-24 text-center">
        <span className="text-5xl">🇸🇻</span>
        <h2 className="mt-6 text-3xl font-black md:text-4xl">
          Una tradición que se comparte
        </h2>
        <p className="mx-auto mt-5 max-w-2xl leading-8 text-gray-600">
          Sabores SV nace para celebrar la riqueza gastronómica de El Salvador,
          conservar nuestras recetas tradicionales y compartir nuestra cultura
          con nuevas generaciones.
        </p>
      </section>

      <footer className="bg-[#30251e] px-6 py-10 text-center text-white">
        <h2 className="text-2xl font-black">
          Sabores<span className="text-[#e69a38]">SV.</span>
        </h2>
        <p className="mt-3 text-sm text-orange-100">
          El auténtico sabor de El Salvador.
        </p>
        <p className="mt-6 text-xs text-gray-400">
          © 2026 Sabores SV. Proyecto académico.
        </p>
      </footer>
    </main>
  );
}
