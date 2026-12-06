
export default function Loading() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#fffaf3]">
      <div className="text-center">
        <div className="mx-auto h-12 w-12 animate-spin rounded-full border-4 border-orange-200 border-t-[#a34324]" />
        <h2 className="mt-5 text-xl font-bold text-[#a34324]">
          Cargando Sabores SV...
        </h2>
        <p className="mt-2 text-gray-600">
          Estamos preparando nuestras recetas.
        </p>
      </div>
    </main>
  );
}
