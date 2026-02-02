import InvoiceForm from "@/components/InvoiceForm";

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-4xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="text-2xl font-bold text-orange-500 tracking-tight">
              GARAGE
            </span>
            <span className="hidden sm:inline text-sm text-gray-400">|</span>
            <span className="hidden sm:inline text-sm text-gray-500">
              Invoice Generator
            </span>
          </div>
          <a
            href="https://www.shopgarage.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-gray-500 hover:text-orange-500 transition-colors"
          >
            shopgarage.com
          </a>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 py-12">
        <div className="text-center mb-10">
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-3">
            Fire Truck Invoice Generator
          </h1>
          <p className="text-gray-500 max-w-lg mx-auto">
            Paste a Garage listing URL below to generate a professional PDF
            invoice for board approval.
          </p>
        </div>

        <InvoiceForm />
      </main>

      <footer className="border-t border-gray-200 bg-white mt-auto">
        <div className="max-w-4xl mx-auto px-4 py-6 text-center text-xs text-gray-400">
          Built for{" "}
          <a
            href="https://www.shopgarage.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-orange-500 hover:underline"
          >
            Garage
          </a>{" "}
          &mdash; America&apos;s marketplace for emergency vehicles
        </div>
      </footer>
    </div>
  );
}
