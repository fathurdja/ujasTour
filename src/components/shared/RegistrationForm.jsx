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
    ? 'w-full rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-white/45 focus:border-[#DAB96A] focus:outline-none'
    : 'w-full rounded-xl border border-[#E2DDD2] bg-[#FAFAFA] px-4 py-3 text-sm text-[#141414] placeholder:text-[#54595F]/65 focus:border-[#986534] focus:bg-white focus:outline-none';

  const labelClass = isDark
    ? 'mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#DAB96A]'
    : 'mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#986534]';

  if (submitted) {
    return (
      <div
        className={`rounded-3xl border p-7 text-center ${
          isDark
            ? 'border-[#DAB96A]/40 bg-[#141414] text-white'
            : 'border-[#DAB96A]/50 bg-[#F7F5EF] text-[#141414]'
        }`}
      >
        <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-full bg-[#DAB96A] text-[#080808]">
          <CheckCircle2 className="h-7 w-7" />
        </div>
        <h4 className="text-xl font-extrabold">Pendaftaran Konsultasi Tercatat</h4>
        <p className={`mt-2 text-sm ${isDark ? 'text-white/75' : 'text-[#54595F]'}`}>
          Terima kasih, <strong>{form.nama || 'Calon Jamaah'}</strong>. Data untuk paket{' '}
          <strong>{form.paket}</strong> siap diteruskan ke admin UJAS TOUR Makassar.
        </p>
        <div className="mt-5 flex flex-wrap justify-center gap-3">
          <a
            href={`https://wa.me/62811444720?text=${waPayload}`}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-[#DAB96A] px-6 py-3 text-sm font-bold text-[#080808] transition hover:bg-[#986534] hover:text-white"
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
                : 'border-[#080808]/25 text-[#141414] hover:bg-white'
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
              className="bg-white text-[#141414]"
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
          className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#986534] px-7 py-3.5 text-sm font-bold text-white shadow-md transition duration-300 hover:bg-[#DAB96A] hover:text-[#080808]"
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
              ? 'border-[#DAB96A] text-[#DAB96A] hover:bg-[#DAB96A] hover:text-[#080808]'
              : 'border-[#080808]/20 bg-white text-[#080808] hover:border-[#DAB96A] hover:bg-[#DAB96A]'
          }`}
        >
          <MessageCircle className="h-4 w-4" />
          Langsung ke WA
        </a>
      </div>
    </form>
  );
}
