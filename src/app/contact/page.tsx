'use client';

import { useState } from 'react';
import { siteConfig } from '@/config/site';
import { FadeIn } from '@/components/animations/FadeIn';

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // API endpoint: POST /api/contact
    setSent(true);
    setForm({ name: '', email: '', subject: '', message: '' });
  };

  const update = (key: string, value: string) => setForm((prev) => ({ ...prev, [key]: value }));
  const inputClass = "w-full px-4 py-3 rounded-xl border border-[var(--color-border)] bg-white focus:outline-none focus:border-[var(--color-primary)] transition-colors";

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
      <FadeIn>
        <h1 className="text-4xl lg:text-5xl font-bold text-[var(--color-text)] mb-4">Contact Us</h1>
        <p className="text-lg text-[var(--color-text-secondary)] mb-12">
          We are here to help. Reach out and we will respond within 24 hours.
        </p>
      </FadeIn>

      <div className="grid lg:grid-cols-2 gap-12">
        <FadeIn>
          <div className="space-y-6">
            <div>
              <h3 className="text-sm font-semibold uppercase tracking-wider text-[var(--color-text-secondary)] mb-1">Email</h3>
              <p className="text-[var(--color-text)]">{siteConfig.company.email}</p>
            </div>
            <div>
              <h3 className="text-sm font-semibold uppercase tracking-wider text-[var(--color-text-secondary)] mb-1">Phone</h3>
              <p className="text-[var(--color-text)]">{siteConfig.company.phone}</p>
            </div>
            <div>
              <h3 className="text-sm font-semibold uppercase tracking-wider text-[var(--color-text-secondary)] mb-1">Address</h3>
              <p className="text-[var(--color-text)]">
                {siteConfig.company.legalName}<br />
                {siteConfig.company.address}<br />
                {siteConfig.company.city}, {siteConfig.company.state} {siteConfig.company.zip}<br />
                {siteConfig.company.country}
              </p>
            </div>
            <div>
              <h3 className="text-sm font-semibold uppercase tracking-wider text-[var(--color-text-secondary)] mb-1">Hours</h3>
              <p className="text-[var(--color-text)]">Monday - Friday: 9am - 5pm EST</p>
            </div>
          </div>
        </FadeIn>

        <FadeIn delay={0.2}>
          {sent ? (
            <div className="bg-[var(--color-background)] rounded-2xl p-8 text-center">
              <h3 className="text-xl font-bold text-[var(--color-primary)] mb-2">Message Sent!</h3>
              <p className="text-[var(--color-text-secondary)]">We will get back to you within 24 hours.</p>
              <button onClick={() => setSent(false)} className="mt-4 text-sm text-[var(--color-accent)] hover:underline">Send another message</button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <input required placeholder="Your name" value={form.name} onChange={(e) => update('name', e.target.value)} className={inputClass} />
              <input required type="email" placeholder="Your email" value={form.email} onChange={(e) => update('email', e.target.value)} className={inputClass} />
              <input required placeholder="Subject" value={form.subject} onChange={(e) => update('subject', e.target.value)} className={inputClass} />
              <textarea required placeholder="Your message" rows={5} value={form.message} onChange={(e) => update('message', e.target.value)} className={inputClass + ' resize-none'} />
              <button type="submit" className="w-full bg-[var(--color-primary)] hover:bg-[var(--color-primary-dark)] text-white font-semibold py-3.5 rounded-xl transition-colors">Send Message</button>
            </form>
          )}
        </FadeIn>
      </div>
    </div>
  );
}
