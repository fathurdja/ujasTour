import { useEffect, useState } from 'react';
import { Send, CheckCircle2, MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl } from '../../data/ujastourData';
import { useUjasContent } from '../../context/UjasContentContext';

export function RegistrationForm({
  preselectedPackage = '',
  variant = 'light',
}) {
  const { packages } = useUjasContent();
  const [form, setForm] = useState({
    nama: '',
    alamat: '',
    wa: '',
    email: '',
    paket: preselectedPackage || packages[0]?.title || '',
    pertanyaan: '',
  });
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (preselectedPackage) {
      setForm((prev) => ({ ...prev, paket: preselectedPackage }));
    }
  }, [preselectedPackage]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const waPayload = `Assalamualaikum UJAS TOUR, saya ingin mendaftar / berkonsultasi:%0A• Nama: ${form.nama || '-'}%0A• Alamat: ${form.alamat || '-'}%0A• No. WA: ${form.wa || '-'}%0A• Email: ${form.email || '-'}%0A• Paket: ${form.paket}%0A• Pertanyaan: ${form.pertanyaan || '-'}`;

  const isDark = variant === 'dark';
  const inputClass = isDark
    ? 'w-full rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-white/45 focus:border-[#F9B405] focus:outline-none'
    : 'w-full rounded-xl border border-[#E2DDD2] bg-[#FAFAFA] px-4 py-3 text-sm text-[#261B0D] placeholder:text-[#5C4E3C]/65 focus:border-[#9C6F00] focus:bg-white focus:outline-none';

  const labelClass = isDark
    ? 'mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#F9B405]'
    : 'mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#9C6F00]';

  if (submitted) {
    return (
      <div
        className={`rounded-3xl border p-7 text-center ${
          isDark
            ? 'border-[#F9B405]/40 bg-[#261B0D] text-white'
            : 'border-[#F9B405]/50 bg-[#FBF7EC] text-[#261B0D]'
        }`}
      >
        <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-full bg-[#F9B405] text-[#1C1409]">
          <CheckCircle2 className="h-7 w-7" />
        </div>
        <h4 className="text-xl font-extrabold">Pendaftaran Konsultasi Tercatat</h4>
        <p className={`mt-2 text-sm ${isDark ? 'text-white/75' : 'text-[#5C4E3C]'}`}>
          Terima kasih, <strong>{form.nama || 'Calon Jamaah'}</strong>. Data untuk paket{' '}
          <strong>{form.paket}</strong> siap diteruskan ke admin UJAS TOUR Makassar.
        </p>
        <div className="mt-5 flex flex-wrap justify-center gap-3">
          <a
            href={`https://wa.me/62811444720?text=${waPayload}`}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-[#F9B405] px-6 py-3 text-sm font-bold text-[#1C1409] transition hover:bg-[#9C6F00] hover:text-white"
          >
            <MessageCircle className="h-4 w-4" />
            Kirim Sekarang via WhatsApp
          </a>
          <button
            type="button"
            onClick={() => setSubmitted(false)}
            className={`rounded-full border px-5 py-3 text-sm font-semibold transition ${
              isDark
                ? 'border-white/25 text-white hover:bg-white/10'
                : 'border-[#1C1409]/25 text-[#261B0D] hover:bg-white'
            }`}
          >
            Ubah Data
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className={labelClass} htmlFor="reg-nama">
            Nama Lengkap *
          </label>
          <input
            id="reg-nama"
            required
            type="text"
            value={form.nama}
            onChange={(e) => setForm({ ...form, nama: e.target.value })}
            placeholder="Contoh: H. Ahmad Fauzan"
            className={inputClass}
          />
        </div>
        <div>
          <label className={labelClass} htmlFor="reg-wa">
            Nomor Telepon / WhatsApp *
          </label>
          <input
            id="reg-wa"
            required
            type="tel"
            value={form.wa}
            onChange={(e) => setForm({ ...form, wa: e.target.value })}
            placeholder="0811-xxxx-xxxx"
            className={inputClass}
          />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className={labelClass} htmlFor="reg-alamat">
            Alamat / Kota Asal *
          </label>
          <input
            id="reg-alamat"
            required
            type="text"
            value={form.alamat}
            onChange={(e) => setForm({ ...form, alamat: e.target.value })}
            placeholder="Makassar / Bone / Gorontalo..."
            className={inputClass}
          />
        </div>
        <div>
          <label className={labelClass} htmlFor="reg-email">
            Alamat Email
          </label>
          <input
            id="reg-email"
            type="email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            placeholder="nama@email.com"
            className={inputClass}
          />
        </div>
      </div>

      <div>
        <label className={labelClass} htmlFor="reg-paket">
          Pilih Paket yang Diminati *
        </label>
        <select
          id="reg-paket"
          value={form.paket}
          onChange={(e) => setForm({ ...form, paket: e.target.value })}
          className={inputClass}
        >
          {packages.map((p) => (
            <option
              key={p.id}
              value={p.title}
              className="bg-white text-[#261B0D]"
            >
              {p.title} — {p.startingPriceLabel}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className={labelClass} htmlFor="reg-pertanyaan">
          Pertanyaan / Jumlah Calon Jamaah
        </label>
        <textarea
          id="reg-pertanyaan"
          rows={3}
          value={form.pertanyaan}
          onChange={(e) => setForm({ ...form, pertanyaan: e.target.value })}
          placeholder="Tulis rencana bulan keberangkatan, jumlah anggota keluarga, atau pertanyaan lainnya..."
          className={inputClass}
        />
      </div>

      <div className="flex flex-col gap-3 pt-1 sm:flex-row">
        <button
          type="submit"
          className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#9C6F00] px-7 py-3.5 text-sm font-bold text-white shadow-md transition duration-300 hover:bg-[#F9B405] hover:text-[#1C1409]"
        >
          <Send className="h-4 w-4" />
          Kirim Pendaftaran
        </button>
        <a
          href={buildWhatsAppUrl(
            `Assalamualaikum UJAS TOUR, saya ${form.nama || 'calon jamaah'} ingin menanyakan paket ${form.paket}.`
          )}
          target="_blank"
          rel="noreferrer"
          className={`inline-flex items-center justify-center gap-2 rounded-full border px-6 py-3.5 text-sm font-bold transition ${
            isDark
              ? 'border-[#F9B405] text-[#F9B405] hover:bg-[#F9B405] hover:text-[#1C1409]'
              : 'border-[#1C1409]/20 bg-white text-[#1C1409] hover:border-[#F9B405] hover:bg-[#F9B405]'
          }`}
        >
          <MessageCircle className="h-4 w-4" />
          Langsung ke WA
        </a>
      </div>
    </form>
  );
}
