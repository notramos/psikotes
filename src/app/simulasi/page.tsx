"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabase";

// --- SOAL ---
const soalList = [
  {
    pertanyaan: "Lanjutkan deret angka: 3, 6, 12, 24, ...?",
    opsi: ["36", "48", "30", "42"],
    jawaban: 1,
  },
  {
    pertanyaan: "Pohon : Hutan = Titik : ...?",
    opsi: ["Garis", "Bidang", "Ruang", "Bintang"],
    jawaban: 0,
  },
  {
    pertanyaan: "Sinonim dari 'INOVASI' adalah?",
    opsi: ["Kreativitas", "Tradisi", "Duplikasi", "Konvensional"],
    jawaban: 0,
  },
  {
    pertanyaan: "Jika semua A adalah B, dan semua B adalah C, maka...",
    opsi: [
      "Semua A adalah C",
      "Semua C adalah A",
      "Hanya sebagian A adalah C",
      "Tidak ada kesimpulan",
    ],
    jawaban: 0,
  },
  {
    pertanyaan: "20% dari 150 adalah?",
    opsi: ["20", "25", "30", "35"],
    jawaban: 2,
  },
  {
    pertanyaan: "Gambar berikutnya dalam deret: ▲, ▲▲, ▲▲▲, ______",
    opsi: ["▲▲▲▲", "▲▲", "▼▼▼▼", "●●●●"],
    jawaban: 0,
  },
  {
    pertanyaan: "Antonim dari 'OPTIMIS' adalah?",
    opsi: ["Riang", "Pesimis", "Ceria", "Bersemangat"],
    jawaban: 1,
  },
  {
    pertanyaan: "5 + 2 × 3 = ?",
    opsi: ["21", "11", "13", "9"],
    jawaban: 1,
  },
  {
    pertanyaan:
      "Jika 12 orang bisa menyelesaikan proyek dalam 8 hari, berapa hari jika hanya 6 orang?",
    opsi: ["12", "14", "16", "18"],
    jawaban: 2,
  },
  {
    pertanyaan: "Gambar mana yang berbeda?",
    opsi: ["🔷", "🔺", "🔶", "🔳"],
    jawaban: 1,
  },
];

export default function Simulasi() {
  const [step, setStep] = useState<"form" | "tes" | "hasil">("form");
  const [nama, setNama] = useState("");
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [current, setCurrent] = useState(0);
  const [jawaban, setJawaban] = useState<number[]>(
    Array(soalList.length).fill(-1)
  );
  const [skor, setSkor] = useState(0);
  const [hasilId, setHasilId] = useState<number | null>(null);

  const total = soalList.length;

  // Validasi form
  const handleSubmitForm = (e: React.FormEvent) => {
    e.preventDefault();
    if (!nama.trim()) return setError("Nama wajib diisi");
    if (!email.includes("@")) return setError("Email tidak valid");
    setError("");
    setStep("tes");
  };

  const simpanJawaban = (idx: number) => {
    const baru = [...jawaban];
    baru[current] = idx;
    setJawaban(baru);
  };

  const goToNext = () => {
    if (current < total - 1) setCurrent(current + 1);
  };

  const goToPrev = () => {
    if (current > 0) setCurrent(current - 1);
  };

  const kumpulkan = async () => {
    let benar = 0;
    soalList.forEach((s, i) => {
      if (jawaban[i] === s.jawaban) benar++;
    });
    setSkor(benar);

    // Simpan ke Supabase
    const { data, error } = await supabase
      .from("simulasi_hasil")
      .insert([
        {
          nama,
          email,
          skor: benar,
          total,
          jawaban: jawaban.map((j, i) => ({
            soal: i + 1,
            jawaban: j,
            benar: j === soalList[i].jawaban,
          })),
        },
      ])
      .select("id");

    if (error) {
      console.error("Gagal simpan:", error);
      alert("Gagal menyimpan hasil. Coba lagi.");
    } else {
      setHasilId(data[0].id);
    }

    setStep("hasil");
  };

  if (step === "form") {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
        <div className="bg-white p-10 rounded-2xl shadow-2xl max-w-md w-full">
          <h2 className="text-3xl font-bold text-gray-800 mb-6 text-center">
            Isi Identitas
          </h2>
          <p className="text-gray-600 mb-6 text-center">
            Untuk menyimpan hasil simulasi
          </p>

          <form onSubmit={handleSubmitForm}>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Nama Lengkap
                </label>
                <input
                  type="text"
                  value={nama}
                  onChange={(e) => setNama(e.target.value)}
                  className="w-full px-4 py-2 border rounded-lg bg-white text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Contoh: Budi Santoso"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-900 mb-1">
                  Email
                </label>
                <input
                  type="email"
                  placeholder="Masukkan email"
                  className="w-full px-4 py-2 border rounded-lg bg-white text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
              {error && <p className="text-red-500 text-sm">{error}</p>}
            </div>

            <button
              type="submit"
              className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 mt-6 rounded-lg transition"
            >
              Mulai Simulasi →
            </button>
          </form>
        </div>
      </div>
    );
  }

  if (step === "tes") {
    const soal = soalList[current];
    const progress = ((current + 1) / total) * 100;

    return (
      <div className="min-h-screen bg-gray-50 py-8 px-4">
        <div className="max-w-3xl mx-auto mb-6">
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className="bg-indigo-600 h-2 rounded-full transition-all duration-300"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
          <p className="text-center text-gray-600 mt-2">
            Soal {current + 1} dari {total}
          </p>
        </div>

        <div className="max-w-3xl mx-auto bg-white rounded-2xl shadow-lg p-8">
          <h3 className="text-2xl font-bold text-gray-800 mb-6">
            {soal.pertanyaan}
          </h3>

          <div className="space-y-4">
            {soal.opsi.map((ops, i) => (
              <label
                key={i}
                className={`flex items-center p-4 border-2 rounded-xl cursor-pointer transition-all ${
                  jawaban[current] === i
                    ? "border-indigo-500 bg-indigo-50"
                    : "border-gray-200 hover:border-gray-300"
                }`}
              >
                <input
                  type="radio"
                  name={`soal-${current}`}
                  checked={jawaban[current] === i}
                  onChange={() => simpanJawaban(i)}
                  className="sr-only"
                />
                <span className="w-5 h-5 border-2 border-gray-300 rounded-full mr-3 flex items-center justify-center">
                  {jawaban[current] === i && (
                    <span className="w-3 h-3 bg-indigo-600 rounded-full"></span>
                  )}
                </span>
                <span className="text-lg">{ops}</span>
              </label>
            ))}
          </div>

          <div className="flex justify-between mt-8">
            <button
              onClick={goToPrev}
              disabled={current === 0}
              className="px-6 py-2 border border-gray-300 rounded-lg font-medium text-gray-700 disabled:opacity-50"
            >
              Sebelumnya
            </button>

            {current === total - 1 ? (
              <button
                onClick={kumpulkan}
                disabled={jawaban[current] === -1}
                className="px-6 py-2 bg-indigo-600 text-white rounded-lg font-medium hover:bg-indigo-700 disabled:opacity-50"
              >
                Kumpulkan
              </button>
            ) : (
              <button
                onClick={goToNext}
                disabled={jawaban[current] === -1}
                className="px-6 py-2 bg-indigo-600 text-white rounded-lg font-medium hover:bg-indigo-700 disabled:opacity-50"
              >
                Berikutnya
              </button>
            )}
          </div>
        </div>
      </div>
    );
  }

  if (step === "hasil") {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-100 flex items-center justify-center p-4">
        <div className="bg-white p-10 rounded-2xl shadow-2xl text-center max-w-md w-full">
          <h2 className="text-4xl font-bold text-green-600 mb-4">
            🎉 Selesai!
          </h2>
          <p className="text-2xl mb-2">
            Skor:{" "}
            <strong>
              {skor}/{total}
            </strong>
          </p>
          <p className="text-gray-600 mb-4">
            Terima kasih telah menyelesaikan simulasi.
          </p>

          {hasilId && (
            <div className="bg-gray-100 p-3 rounded-lg text-sm mb-4">
              <strong>ID Hasil:</strong> #{hasilId}
            </div>
          )}

          <button
            onClick={() => (window.location.href = "/")}
            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 px-6 rounded-xl transition"
          >
            Kembali ke Beranda
          </button>
        </div>
      </div>
    );
  }

  return null;
}
