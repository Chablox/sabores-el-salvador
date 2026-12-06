
import { supabase } from "@/lib/supabase";
import { notFound } from "next/navigation";
import Link from "next/link";

type Receta = {
  nombre: string;
  slug: string;
  descripcion: string;
  ingredientes: string;
  preparacion: string;
  tiempo: string;
  imagen: string | null;
  categoria_id: number | null;
};

export default async function PaginaReceta({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const { data: receta, error } = await supabase
    .from("recetas")
    .select("*")
    .eq("slug", slug)
    .single();

  if (error || !receta) {
    notFound();
  }

  const datos = receta as Receta;

  let nombreCategoria = "Tradición";

  if (datos.categoria_id) {
    const { data: categoria } = await supabase
      .from("categorias")
      .select("nombre")
      .eq("id", datos.categoria_id)
      .single();

    if (categoria) {
      nombreCategoria = categoria.nombre;
    }
  }

  return (
    <main className="min-h-screen bg-[#fffaf3] text-[#30251e]">
      <header className="border-b border-orange-100 bg-white px-6 py-5">
        <nav className="mx-auto flex max-w-6xl items-center justify-between">
          <Link href="/" className="text-2xl font-black text-[#a34324]">
            Sabores<span className="text-[#e69a38]">SV.</span>
          </Link>

          <Link
            href="/#recetas"
            className="font-semibold text-[#a34324] hover:underline"
          >
            ← Volver a recetas
          </Link>
        </nav>
      </header>

      <article className="mx-auto max-w-5xl px-6 py-12">
        {datos.imagen && (
          <div
            className="h-72 rounded-3xl bg-cover bg-center md:h-[420px]"
            role="img"
            aria-label={datos.nombre}
            style={{ backgroundImage: `url('${datos.imagen}')` }}
          />
        )}

        <div className="mx-auto max-w-3xl">
          <span className="mt-10 inline-block rounded-full bg-orange-100 px-4 py-2 text-sm font-bold text-[#a34324]">
            {nombreCategoria}
          </span>

          <h1 className="mt-5 text-4xl font-black md:text-5xl">
            {datos.nombre}
          </h1>

          <p className="mt-5 text-lg leading-8 text-gray-600">
            {datos.descripcion}
          </p>

          <p className="mt-6 font-semibold text-[#a34324]">
            ⏱ Tiempo de preparación: {datos.tiempo}
          </p>

          <section className="mt-12">
            <h2 className="text-2xl font-black">Ingredientes</h2>
            <div className="mt-5 whitespace-pre-line rounded-2xl bg-white p-6 leading-8 shadow-sm">
              {datos.ingredientes}
            </div>
          </section>

          <section className="mt-10">
            <h2 className="text-2xl font-black">Preparación</h2>
            <div className="mt-5 whitespace-pre-line rounded-2xl bg-white p-6 leading-8 shadow-sm">
              {datos.preparacion}
            </div>
          </section>

          <div className="mt-12 text-center">
            <Link
              href="/"
              className="inline-block rounded-full bg-[#a34324] px-8 py-4 font-bold text-white transition hover:bg-[#7f321b]"
            >
              Volver al inicio
            </Link>
          </div>
        </div>
      </article>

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
