
"use client";

export default function Error({
  reset,
}: {
  reset: () => void;
}) {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#fffaf3] px-6">
      <div className="max-w-lg rounded-3xl bg-white p-8 text-center shadow">
        <h1 className="text-3xl font-black text-[#a34324]">
          Algo salió mal
        </h1>

        <p className="mt-4 text-gray-600">
          No pudimos cargar la información. Intenta nuevamente.
        </p>

        <button
          onClick={() => reset()}
          className="mt-7 rounded-full bg-[#a34324] px-7 py-3 font-bold text-white hover:bg-[#7f321b]"
        >
          Intentar de nuevo
        </button>
      </div>
    </main>
  );
}
