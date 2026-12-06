
import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#fffaf3] px-6">
      <div className="max-w-lg rounded-3xl bg-white p-8 text-center shadow">
        <h1 className="text-6xl font-black text-[#a34324]">404</h1>

        <h2 className="mt-4 text-2xl font-bold">
          Página no encontrada
        </h2>

        <p className="mt-3 text-gray-600">
          Lo sentimos, la página que buscas no existe.
        </p>

        <Link
          href="/"
          className="mt-7 inline-block rounded-full bg-[#a34324] px-7 py-3 font-bold text-white hover:bg-[#7f321b]"
        >
          Volver al inicio
        </Link>
      </div>
    </main>
  );
}
