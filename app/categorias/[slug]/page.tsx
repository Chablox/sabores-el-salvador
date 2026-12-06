
import { supabase } from "@/lib/supabase";
import { notFound } from "next/navigation";
import Link from "next/link";

export default async function PaginaCategoria({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const { data: categoria, error } = await supabase
    .from("categorias")
    .select("*")
    .eq("slug", slug)
    .single();

  if (error || !categoria) {
    notFound();
  }

  const { data: recetas, error: recetasError } = await supabase
    .from("recetas")
    .select("*")
    .eq("categoria_id", categoria.id)
    .order("id");

  if (recetasError) {
    throw new Error("No se pudieron cargar las recetas.");
  }

  return (
    <main className="min-h-screen bg-[#fffaf3] text-[#30251e]">
      <header className="border-b border-orange-100 bg-white px-6 py-5">
        <nav className="mx-auto flex max-w-6xl items-center justify-between">
          <Link href="/" className="text-2xl font-black text-[#a34324]">
            Sabores<span className="text-[#e69a38]">SV.</span>
          </Link>
          <Link href="/" className="font-semibold text-[#a34324] hover:underline">
            ← Inicio
          </Link>
        </nav>
      </header>

      <section className="mx-auto max-w-7xl px-6 py-16">
        <div className="text-center">
          <span className="text-sm font-bold uppercase tracking-widest text-[#c45c30]">
            Gastronomía salvadoreña
          </span>
          <h1 className="mt-4 text-4xl font-black md:text-5xl">
            {categoria.nombre}
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-gray-600">
            {categoria.descripcion || "Descubre nuestras recetas tradicionales."}
          </p>
        </div>

        {recetas && recetas.length > 0 ? (
          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {recetas.map((receta) => (
              <article
                key={receta.id}
                className="overflow-hidden rounded-3xl bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
              >
                {receta.imagen && (
                  <div
                    className="h-60 bg-cover bg-center"
                    role="img"
                    aria-label={receta.nombre}
                    style={{ backgroundImage: `url('${receta.imagen}')` }}
                  />
                )}

                <div className="p-6">
                  <h2 className="text-xl font-black">{receta.nombre}</h2>
                  <p className="mt-3 text-sm leading-6 text-gray-600">
                    {receta.descripcion}
                  </p>
                  <div className="mt-5 flex items-center justify-between border-t border-gray-100 pt-4">
                    <span className="text-sm text-gray-500">
                      ⏱ {receta.tiempo}
                    </span>
                    <Link
                      href={`/recetas/${receta.slug}`}
                      className="font-bold text-[#a34324] hover:underline"
                    >
                      Ver receta →
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <p className="mt-12 text-center text-gray-600">
            Todavía no hay recetas en esta categoría.
          </p>
        )}
      </section>

      <footer className="bg-[#30251e] px-6 py-8 text-center text-white">
        <p className="font-bold">
          Sabores<span className="text-[#e69a38]">SV.</span>
        </p>
        <p className="mt-2 text-sm text-orange-100">
          El auténtico sabor de El Salvador.
        </p>
      </footer>
    </main>
  );
}
