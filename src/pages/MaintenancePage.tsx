export default function MaintenancePage() {
  return (
    <main className="min-h-screen bg-stone-50 flex items-center justify-center px-6">
      <div className="max-w-2xl text-center">
        <h1 className="text-4xl md:text-5xl font-serif text-[#44594B] mb-8">
          Hidak Önmagunkhoz
        </h1>

        <div className="w-20 h-px bg-[#B8A98C] mx-auto mb-8" />

        <h2 className="text-2xl md:text-3xl text-[#44594B] mb-6">
          Hamarosan indulunk
        </h2>

        <p className="text-lg text-stone-700 leading-8 mb-4">
          Weboldalunk jelenleg a végső simításokon dolgozik.
        </p>

        <p className="text-lg text-stone-700 leading-8 mb-12">
          Hamarosan szeretettel várjuk Önt megújult felületünkön.
        </p>

        <div className="text-stone-600 space-y-2">
          <p className="font-medium">Kapcsolat</p>

          <a
            href="mailto:hidak.onismeret@gmail.com"
            className="text-[#44594B] hover:underline"
          >
            hidak.onismeret@gmail.com
          </a>
        </div>
      </div>
    </main>
  );
}