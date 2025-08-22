// app/page.tsx
import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Navbar */}
      <nav className="bg-white shadow-md">
        <div className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-indigo-700">PsikotesPro.id</h1>
          <div className="space-x-6">
            <Link href="#layanan" className="hover:text-indigo-600">
              Layanan
            </Link>
            <Link href="/simulasi" className="hover:text-indigo-600">
              Simulasi Gratis
            </Link>
            <Link href="#kontak" className="hover:text-indigo-600">
              Kontak
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="max-w-6xl mx-auto px-4 py-16 text-center">
        <h1 className="text-5xl font-extrabold text-gray-800 mb-4">
          Tes Psikologi{" "}
          <span className="text-indigo-600">Online & Profesional</span>
        </h1>
        <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
          Untuk rekrutmen, minat bakat, SIM, CPNS, dan konseling karier.
          Dikerjakan oleh psikolog terdaftar HIMPSI.
        </p>
        <div className="space-x-4">
          <Link
            href="/daftar"
            className="bg-indigo-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-indigo-700 transition"
          >
            Daftar Tes Sekarang
          </Link>
          <Link
            href="/simulasi"
            className="border border-indigo-600 text-indigo-600 px-8 py-3 rounded-lg font-semibold hover:bg-indigo-50 transition"
          >
            Coba Simulasi Gratis
          </Link>
        </div>
      </section>

      {/* Layanan */}
      <section id="layanan" className="bg-white py-16">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-gray-800 mb-10">
            Layanan Kami
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "Tes Minat & Bakat",
                desc: "Untuk siswa SMA/kuliah/pindah karier",
              },
              {
                title: "Tes Rekrutmen",
                desc: "Untuk perusahaan: karyawan, manajer, dll",
              },
              {
                title: "Tes SIM & CPNS",
                desc: "Persiapan tes dinas, TNI/Polri, ASN",
              },
            ].map((item, i) => (
              <div
                key={i}
                className="p-6 border rounded-lg shadow hover:shadow-md transition"
              >
                <h3 className="text-xl font-semibold text-gray-800 mb-2">
                  {item.title}
                </h3>
                <p className="text-gray-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Simulasi CTA */}
      <section className="py-16 bg-indigo-600 text-white text-center">
        <h2 className="text-3xl font-bold mb-4">Ingin Coba Dulu?</h2>
        <p className="text-xl mb-6">
          Kerjakan simulasi gratis 5 soal sekarang!
        </p>
        <Link
          href="/simulasi"
          className="bg-white text-indigo-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition"
        >
          Mulai Simulasi →
        </Link>
      </section>

      {/* Footer */}
      <footer id="kontak" className="bg-gray-800 text-white py-12">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <h3 className="text-2xl font-bold mb-4">PsikotesPro.id</h3>
          <p className="mb-2">📧 info@psikotespro.id</p>
          <p className="mb-2">📞 (021) 1234-5678</p>
          <p>Jakarta, Indonesia | Psikolog Terdaftar HIMPSI</p>
        </div>
      </footer>
    </div>
  );
}
