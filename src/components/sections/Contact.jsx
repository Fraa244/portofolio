import { useState } from 'react';
import { FiSend } from 'react-icons/fi';

// Diisi lewat file .env (lihat .env.example) -- JANGAN taruh URL webhook
// langsung di sini kalau repo-nya bakal di-push ke GitHub publik.
const WEBHOOK_URL = import.meta.env.VITE_DISCORD_WEBHOOK_URL;

const INITIAL_FORM = { name: '', email: '', message: '', company: '' };

export default function Contact() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [status, setStatus] = useState('idle'); // idle | sending | success | error

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (status !== 'idle') setStatus('idle'); // reset pesan sukses/error pas mulai ngetik lagi
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Honeypot: field ini disembunyiin dari user beneran lewat CSS.
    // Kalau keisi, kemungkinan besar itu bot -- diem-diem aja, jangan kirim.
    if (form.company) {
      setStatus('success');
      setForm(INITIAL_FORM);
      return;
    }

    if (!WEBHOOK_URL) {
      console.error('VITE_DISCORD_WEBHOOK_URL belum di-set. Cek file .env (contoh: .env.example).');
      setStatus('error');
      return;
    }

    setStatus('sending');

    try {
      const res = await fetch(WEBHOOK_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          embeds: [
            {
              title: '📬 New message from portfolio',
              color: 0x9333ea,
              fields: [
                { name: 'Name', value: form.name || '-', inline: true },
                { name: 'Email', value: form.email || '-', inline: true },
                { name: 'Message', value: form.message || '-' },
              ],
              timestamp: new Date().toISOString(),
            },
          ],
        }),
      });

      if (!res.ok) throw new Error(`Webhook merespons status ${res.status}`);

      setStatus('success');
      setForm(INITIAL_FORM);
    } catch (err) {
      console.error('Gagal kirim ke Discord webhook:', err);
      setStatus('error');
    }
  };

  const inputClass =
    'w-full px-5 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder-white/40 backdrop-blur-sm focus:outline-none focus:border-purple-400/60 transition-colors duration-300';

  return (
    <section
      id="contact"
      className="snap-section relative w-full min-h-svh flex items-center py-20 sm:py-24 px-6 sm:px-10"
    >
      <div className="max-w-xl mx-auto w-full">
        <h2 className="text-4xl sm:text-5xl md:text-6xl font-black text-white text-center tracking-tight drop-shadow-lg mb-4">
          CONTACT ME
        </h2>
        <p className="text-white/70 text-center mb-10 sm:mb-12 drop-shadow-md">
          Got a project in mind or just want to say hi? Send a message below.
        </p>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          {/* Honeypot anti-bot -- kosong & gak keliatan buat user beneran */}
          <input
            type="text"
            name="company"
            value={form.company}
            onChange={handleChange}
            tabIndex="-1"
            autoComplete="off"
            className="hidden"
            aria-hidden="true"
          />

          <input
            type="text"
            name="name"
            placeholder="Name"
            required
            value={form.name}
            onChange={handleChange}
            className={inputClass}
          />
          <input
            type="email"
            name="email"
            placeholder="Email"
            required
            value={form.email}
            onChange={handleChange}
            className={inputClass}
          />
          <textarea
            name="message"
            placeholder="Message"
            required
            rows={5}
            value={form.message}
            onChange={handleChange}
            className={`${inputClass} resize-none`}
          />

          <button
            type="submit"
            disabled={status === 'sending'}
            className="flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-purple-600 hover:bg-purple-700 disabled:opacity-50 disabled:cursor-not-allowed text-white font-semibold transition-colors duration-300 mt-2"
          >
            <FiSend size={16} />
            {status === 'sending' ? 'Sending...' : 'Send Message'}
          </button>

          {status === 'success' && (
            <p className="text-emerald-400 text-sm text-center">
              Message sent! I'll get back to you soon.
            </p>
          )}
          {status === 'error' && (
            <p className="text-red-400 text-sm text-center">
              Something went wrong. Please try again, or reach out via email/GitHub above.
            </p>
          )}
        </form>
      </div>
    </section>
  );
}
