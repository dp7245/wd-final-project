import { useState, type FormEvent } from 'react';
import {
  CheckCircle2,
  Clock,
  Coffee,
  Instagram,
  Leaf,
  Mail,
  MapPin,
  Phone,
  Send,
  ShieldCheck,
  Star,
} from 'lucide-react';
import { motion } from 'motion/react';
import {
  BUSINESS_INFO,
  GALLERY_PHOTOS,
  TESTIMONIALS,
  type GalleryPhoto,
} from '../data/cafeData';

interface ReviewsContactFooterProps {
  onOpenLightbox: (photos: GalleryPhoto[], index: number) => void;
}

export function ReviewsContactFooter({ onOpenLightbox }: ReviewsContactFooterProps) {
  const [formState, setFormState] = useState({
    name: '',
    phone: '',
    email: '',
    subject: 'Table / Group Booking',
    message: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const nextErrors: Record<string, string> = {};
    const digits = formState.phone.replace(/\D/g, '');

    if (!formState.name.trim()) {
      nextErrors.name = 'Please enter your name.';
    }
    if (digits.length < 10 || digits.length > 15) {
      nextErrors.phone = 'Enter a valid 10–15 digit phone number.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formState.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (formState.message.trim().length < 10) {
      nextErrors.message = 'Please share at least 10 characters about your enquiry.';
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setSubmitted(true);
    setFormState({
      name: '',
      phone: '',
      email: '',
      subject: 'Table / Group Booking',
      message: '',
    });
  };

  return (
    <>
      {/* Testimonials Section */}
      <section className="bg-[#0E3B2D] border-t border-white/10 py-20 lg:py-28 text-white">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
          <motion.div
            initial={{ opacity: 0.92, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="text-center mb-14"
          >
            <span className="inline-block text-[11px] font-semibold uppercase tracking-[0.35em] text-[#C9A050] mb-3">
              Raipur Loves Us
            </span>
            <h2 className="font-display text-[clamp(2.1rem,4vw,3.1rem)] font-bold uppercase text-white">
              What Our Guests Say
            </h2>
            <div
              className="mx-auto my-4 h-0.5 w-16"
              style={{ background: 'linear-gradient(90deg, transparent, #C9A050, transparent)' }}
            />
          </motion.div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {TESTIMONIALS.map((review) => (
              <article
                key={review.author}
                className="flex flex-col justify-between rounded-[26px] border border-white/10 bg-white/[0.06] p-7 sm:p-8 transition-all duration-300 hover:-translate-y-1.5 hover:border-[#C9A050]/35 hover:bg-white/[0.1]"
              >
                <div>
                  <div className="mb-4 flex items-center gap-1 text-[#C9A050]" aria-label="5 out of 5 stars">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-[#C9A050]" />
                    ))}
                  </div>
                  <blockquote className="text-[15px] italic leading-relaxed text-white/85">
                    &ldquo;{review.quote}&rdquo;
                  </blockquote>
                </div>

                <div className="mt-6 border-t border-white/10 pt-4">
                  <strong className="block font-display text-lg font-bold uppercase tracking-[0.04em] text-white">
                    {review.author}
                  </strong>
                  <span className="text-xs text-white/50">{review.role}</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Social Connect & Instagram Grid */}
      <section className="bg-[#F0ECE3] py-20 lg:py-28">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
          <div className="text-center mb-12">
            <span className="inline-block text-[11px] font-semibold uppercase tracking-[0.35em] text-[#C9A050] mb-3">
              Connect &amp; Follow
            </span>
            <h2 className="font-display text-[clamp(2.1rem,4vw,3.1rem)] font-bold uppercase text-[#1A1A1A]">
              Follow Our Journey
            </h2>
            <div
              className="mx-auto my-4 h-0.5 w-16"
              style={{ background: 'linear-gradient(90deg, transparent, #C9A050, transparent)' }}
            />
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3 mb-12">
            <a
              href={BUSINESS_INFO.instagramUrl}
              target="_blank"
              rel="noreferrer"
              className="group rounded-[26px] border border-black/5 bg-white p-8 transition-all duration-300 hover:-translate-y-2 hover:border-[#e1306c]/50 hover:shadow-[0_24px_60px_rgba(0,0,0,0.12)]"
            >
              <div
                className="mb-5 flex h-16 w-16 items-center justify-center rounded-full text-white transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6"
                style={{ background: 'linear-gradient(45deg, #f09433, #e6683c, #dc2743, #cc2366, #bc1888)' }}
              >
                <Instagram className="h-7 w-7" />
              </div>
              <h3 className="font-display text-2xl font-bold uppercase text-[#1A1A1A]">
                Instagram
              </h3>
              <p className="mt-2 text-sm text-[#6B6B6B]">
                Daily morning tawa reels, weekend dosa specials, and festive sweets from {BUSINESS_INFO.instagramHandle}.
              </p>
              <span className="mt-4 inline-block text-xs font-bold uppercase tracking-[0.12em] text-[#C9A050]">
                Follow {BUSINESS_INFO.instagramHandle} →
              </span>
            </a>

            <a
              href={BUSINESS_INFO.mapsUrl}
              target="_blank"
              rel="noreferrer"
              className="group rounded-[26px] border border-black/5 bg-white p-8 transition-all duration-300 hover:-translate-y-2 hover:border-[#4285f4]/50 hover:shadow-[0_24px_60px_rgba(0,0,0,0.12)]"
            >
              <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-[#0E3B2D] text-[#C9A050] transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6">
                <MapPin className="h-7 w-7" />
              </div>
              <h3 className="font-display text-2xl font-bold uppercase text-[#1A1A1A]">
                Google Maps
              </h3>
              <p className="mt-2 text-sm text-[#6B6B6B]">
                One-tap navigation to Mahaveer Nagar Chowk, Ring Road No. 1, Raipur, plus verified guest reviews.
              </p>
              <span className="mt-4 inline-block text-xs font-bold uppercase tracking-[0.12em] text-[#C9A050]">
                Open in Google Maps →
              </span>
            </a>

            <a
              href={`mailto:${BUSINESS_INFO.email}`}
              className="group rounded-[26px] border border-black/5 bg-white p-8 transition-all duration-300 hover:-translate-y-2 hover:border-[#C9A050]/70 hover:shadow-[0_24px_60px_rgba(0,0,0,0.12)]"
            >
              <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-[#C9A050]/15 text-[#0E3B2D] transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6">
                <Mail className="h-7 w-7" />
              </div>
              <h3 className="font-display text-2xl font-bold uppercase text-[#1A1A1A]">
                Direct Email
              </h3>
              <p className="mt-2 text-sm text-[#6B6B6B]">
                Reach our team at {BUSINESS_INFO.email} for bulk breakfast boxes, celebrations, or feedback.
              </p>
              <span className="mt-4 inline-block text-xs font-bold uppercase tracking-[0.12em] text-[#C9A050]">
                Write to Us →
              </span>
            </a>
          </div>

          {/* 6-Tile Square Real Photo Strip */}
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {GALLERY_PHOTOS.slice(0, 6).map((photo, idx) => (
              <button
                key={photo.src}
                type="button"
                onClick={() => onOpenLightbox(GALLERY_PHOTOS, idx)}
                aria-label={`View ${photo.caption}`}
                className="group relative aspect-square overflow-hidden rounded-[20px] bg-white shadow-sm focus-visible:outline-2 focus-visible:outline-[#C9A050]"
              >
                <img
                  src={photo.src}
                  alt={photo.caption}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 flex items-center justify-center bg-black/55 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  <Instagram className="h-6 w-6 text-white" />
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Full-Width CTA Banner */}
      <section className="relative overflow-hidden bg-[#0A2D22] py-20 lg:py-24 text-center text-white">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse at 65% 50%, rgba(201, 160, 80, 0.14) 0%, transparent 60%)',
          }}
        />
        <div className="relative z-10 mx-auto max-w-[900px] px-5 sm:px-8">
          <span className="inline-block text-[11px] font-semibold uppercase tracking-[0.35em] text-[#C9A050]">
            Mahaveer Nagar · Raipur
          </span>
          <h2 className="mt-4 font-display text-[clamp(2.4rem,5.5vw,4.5rem)] font-bold uppercase leading-[1.08] text-white">
            Come for the{' '}
            <em className="font-accent italic font-semibold normal-case text-[#C9A050]">
              Tradition
            </em>
            ,<br />
            Stay for the{' '}
            <em className="font-accent italic font-semibold normal-case text-[#C9A050]">
              Taste
            </em>
          </h2>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <a
              href={BUSINESS_INFO.mapsUrl}
              target="_blank"
              rel="noreferrer"
              className="btn-gold-sweep inline-flex items-center gap-2.5 rounded-full px-8 py-3.5 text-xs font-bold uppercase tracking-[0.14em]"
            >
              <span className="relative z-10">Find Us on Google Maps</span>
            </a>
            <a
              href="#menu"
              className="inline-flex items-center gap-2 rounded-full border-2 border-white/40 px-8 py-3.5 text-xs font-bold uppercase tracking-[0.14em] text-white transition-all duration-300 hover:border-[#C9A050] hover:text-[#C9A050]"
            >
              Browse Menu
            </a>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="bg-[#FAF8F3] py-20 lg:py-28">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-stretch">
            {/* Left Dark Green Contact Panel */}
            <div className="lg:col-span-5 flex flex-col justify-between rounded-[32px] bg-[#0E3B2D] p-8 sm:p-11 text-white shadow-[0_30px_70px_rgba(0,0,0,0.16)]">
              <div>
                <span className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#C9A050]">
                  Get in Touch
                </span>
                <h2 className="mt-3 font-display text-3xl sm:text-4xl font-bold uppercase text-white">
                  We&rsquo;d Love to{' '}
                  <em className="font-accent italic font-semibold normal-case text-[#C9A050]">
                    Hear From You
                  </em>
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-white/65">
                  Whether it&rsquo;s a morning group table, wedding catering enquiry, or feedback on your benne dosa — our team is happy to help.
                </p>

                <div className="mt-8 space-y-5">
                  <div className="flex items-start gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#C9A050]/30 bg-[#C9A050]/15 text-[#C9A050]">
                      <MapPin className="h-4 w-4" />
                    </div>
                    <div>
                      <span className="block text-[11px] font-bold uppercase tracking-[0.15em] text-[#C9A050]">
                        Location
                      </span>
                      <span className="text-sm text-white/85">{BUSINESS_INFO.addressFull}</span>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#C9A050]/30 bg-[#C9A050]/15 text-[#C9A050]">
                      <Phone className="h-4 w-4" />
                    </div>
                    <div>
                      <span className="block text-[11px] font-bold uppercase tracking-[0.15em] text-[#C9A050]">
                        Call Us
                      </span>
                      <span className="text-sm tabular-nums text-white/85">
                        {BUSINESS_INFO.phonePrimary} &nbsp;|&nbsp; {BUSINESS_INFO.phoneSecondary}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#C9A050]/30 bg-[#C9A050]/15 text-[#C9A050]">
                      <Mail className="h-4 w-4" />
                    </div>
                    <div>
                      <span className="block text-[11px] font-bold uppercase tracking-[0.15em] text-[#C9A050]">
                        Email
                      </span>
                      <span className="text-sm text-white/85">{BUSINESS_INFO.email}</span>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#C9A050]/30 bg-[#C9A050]/15 text-[#C9A050]">
                      <Clock className="h-4 w-4" />
                    </div>
                    <div>
                      <span className="block text-[11px] font-bold uppercase tracking-[0.15em] text-[#C9A050]">
                        Opening Hours
                      </span>
                      <span className="text-sm text-white/85">{BUSINESS_INFO.hours}</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-8 flex items-center gap-3 pt-6 border-t border-white/10">
                <a
                  href={BUSINESS_INFO.instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Instagram"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-white/80 transition-colors hover:border-[#C9A050] hover:bg-[#C9A050] hover:text-[#0A2D22]"
                >
                  <Instagram className="h-4 w-4" />
                </a>
                <a
                  href={BUSINESS_INFO.mapsUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Google Maps"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-white/80 transition-colors hover:border-[#C9A050] hover:bg-[#C9A050] hover:text-[#0A2D22]"
                >
                  <MapPin className="h-4 w-4" />
                </a>
                <a
                  href={`mailto:${BUSINESS_INFO.email}`}
                  aria-label="Email Cafe Bengaluru"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-white/80 transition-colors hover:border-[#C9A050] hover:bg-[#C9A050] hover:text-[#0A2D22]"
                >
                  <Mail className="h-4 w-4" />
                </a>
              </div>
            </div>

            {/* Right White Form Card */}
            <div className="lg:col-span-7 rounded-[32px] border border-black/5 bg-white p-8 sm:p-11 shadow-[0_12px_40px_rgba(0,0,0,0.08)]">
              <h3 className="font-display text-2xl sm:text-3xl font-bold uppercase text-[#1A1A1A]">
                Send an Enquiry
              </h3>
              <p className="mt-1.5 text-sm text-[#6B6B6B]">
                Share your booking date or catering headcount and we will reach back promptly.
              </p>

              {submitted && (
                <div
                  role="status"
                  className="mt-5 flex items-center gap-3 rounded-2xl border border-[#0E3B2D]/20 bg-[#0E3B2D]/5 px-5 py-4 text-sm text-[#0E3B2D]"
                >
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-[#0E3B2D]" />
                  <span>
                    Thank you! Your enquiry for Cafe Bengaluru has been recorded—for urgent orders please call{' '}
                    <strong className="tabular-nums">{BUSINESS_INFO.phonePrimary}</strong>.
                  </span>
                </div>
              )}

              <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="cf-name" className="block text-xs font-bold uppercase tracking-[0.12em] text-[#1A1A1A]">
                      Full Name
                    </label>
                    <input
                      id="cf-name"
                      type="text"
                      value={formState.name}
                      onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                      placeholder="Your name"
                      className={`mt-1.5 w-full rounded-xl border px-4 py-3 text-sm outline-none transition-colors ${
                        errors.name
                          ? 'border-red-500 bg-red-50/40'
                          : 'border-black/15 focus:border-[#C9A050]'
                      }`}
                    />
                    {errors.name && <p className="mt-1 text-xs text-red-600">{errors.name}</p>}
                  </div>

                  <div>
                    <label htmlFor="cf-phone" className="block text-xs font-bold uppercase tracking-[0.12em] text-[#1A1A1A]">
                      Phone Number
                    </label>
                    <input
                      id="cf-phone"
                      type="tel"
                      value={formState.phone}
                      onChange={(e) => setFormState({ ...formState, phone: e.target.value })}
                      placeholder="+91 98XXX XXXXX"
                      className={`mt-1.5 w-full rounded-xl border px-4 py-3 text-sm tabular-nums outline-none transition-colors ${
                        errors.phone
                          ? 'border-red-500 bg-red-50/40'
                          : 'border-black/15 focus:border-[#C9A050]'
                      }`}
                    />
                    {errors.phone && <p className="mt-1 text-xs text-red-600">{errors.phone}</p>}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="cf-email" className="block text-xs font-bold uppercase tracking-[0.12em] text-[#1A1A1A]">
                      Email Address
                    </label>
                    <input
                      id="cf-email"
                      type="email"
                      value={formState.email}
                      onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                      placeholder="you@example.com"
                      className={`mt-1.5 w-full rounded-xl border px-4 py-3 text-sm outline-none transition-colors ${
                        errors.email
                          ? 'border-red-500 bg-red-50/40'
                          : 'border-black/15 focus:border-[#C9A050]'
                      }`}
                    />
                    {errors.email && <p className="mt-1 text-xs text-red-600">{errors.email}</p>}
                  </div>

                  <div>
                    <label htmlFor="cf-subject" className="block text-xs font-bold uppercase tracking-[0.12em] text-[#1A1A1A]">
                      Subject
                    </label>
                    <select
                      id="cf-subject"
                      value={formState.subject}
                      onChange={(e) => setFormState({ ...formState, subject: e.target.value })}
                      className="mt-1.5 w-full rounded-xl border border-black/15 bg-white px-4 py-3 text-sm outline-none transition-colors focus:border-[#C9A050]"
                    >
                      <option>Table / Group Booking</option>
                      <option>Wedding / Event Catering</option>
                      <option>Corporate Tiffin Order</option>
                      <option>Feedback &amp; Suggestions</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="cf-message" className="block text-xs font-bold uppercase tracking-[0.12em] text-[#1A1A1A]">
                    Message
                  </label>
                  <textarea
                    id="cf-message"
                    rows={4}
                    value={formState.message}
                    onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                    placeholder="Tell us about your visit, group size, or catering requirements..."
                    className={`mt-1.5 w-full rounded-xl border px-4 py-3 text-sm outline-none transition-colors ${
                      errors.message
                        ? 'border-red-500 bg-red-50/40'
                        : 'border-black/15 focus:border-[#C9A050]'
                    }`}
                  />
                  {errors.message && <p className="mt-1 text-xs text-red-600">{errors.message}</p>}
                </div>

                <button
                  type="submit"
                  className="btn-gold-sweep inline-flex w-full sm:w-auto items-center justify-center gap-2.5 rounded-full px-8 py-3.5 text-xs font-bold uppercase tracking-[0.14em]"
                >
                  <span className="relative z-10 inline-flex items-center gap-2">
                    Send Message <Send className="h-4 w-4" />
                  </span>
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#0A2D22] text-white border-t border-white/5">
        {/* Top 5-Pillar Beverage Bar */}
        <div className="border-b border-white/5 bg-black/35 py-7">
          <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
            <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-5">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#C9A050]/25 bg-[#C9A050]/10 text-[#C9A050]">
                  <Coffee className="h-4 w-4" />
                </div>
                <div>
                  <strong className="block text-sm font-bold text-white">Filter Coffee</strong>
                  <span className="text-[11px] text-white/45">Freshly brewed daily</span>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#C9A050]/25 bg-[#C9A050]/10 text-[#C9A050]">
                  <Leaf className="h-4 w-4" />
                </div>
                <div>
                  <strong className="block text-sm font-bold text-white">100% Vegetarian</strong>
                  <span className="text-[11px] text-white/45">Jain options available</span>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#C9A050]/25 bg-[#C9A050]/10 text-[#C9A050]">
                  <Star className="h-4 w-4" />
                </div>
                <div>
                  <strong className="block text-sm font-bold text-white">Bengaluru Craft</strong>
                  <span className="text-[11px] text-white/45">Authentic Benne Dosas</span>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#C9A050]/25 bg-[#C9A050]/10 text-[#C9A050]">
                  <Clock className="h-4 w-4" />
                </div>
                <div>
                  <strong className="block text-sm font-bold text-white">Open 7 Days</strong>
                  <span className="text-[11px] text-white/45">8:30 AM – 11:00 PM</span>
                </div>
              </div>

              <div className="col-span-2 sm:col-span-1 flex items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#C9A050]/25 bg-[#C9A050]/10 text-[#C9A050]">
                  <MapPin className="h-4 w-4" />
                </div>
                <div>
                  <strong className="block text-sm font-bold text-white">Mahaveer Nagar</strong>
                  <span className="text-[11px] text-white/45">Ring Road No. 1, Raipur</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Main 4-Column Footer */}
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8 py-14 lg:py-16">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
            {/* Brand Column */}
            <div className="lg:col-span-4">
              <img
                src={BUSINESS_INFO.logo}
                alt="Cafe Bengaluru"
                referrerPolicy="no-referrer"
                className="h-12 w-auto brightness-0 invert opacity-90"
              />
              <p className="mt-3 text-[11px] font-bold uppercase tracking-[0.22em] text-[#C9A050]">
                {BUSINESS_INFO.tagline}
              </p>
              <p className="mt-3 max-w-xs text-sm leading-relaxed text-white/55">
                Bringing Karnataka&rsquo;s classic Benne Masala Dosa, Ghee Podi Thatte Idli, and brass-davara Filter Coffee to Raipur.
              </p>
            </div>

            {/* Quick Links */}
            <div className="lg:col-span-2">
              <h4 className="font-display text-xs font-bold uppercase tracking-[0.2em] text-white mb-5">
                Explore
              </h4>
              <ul className="space-y-2.5 text-sm text-white/55">
                <li><a href="#home" className="hover:text-[#C9A050] transition-colors">Home</a></li>
                <li><a href="#heritage" className="hover:text-[#C9A050] transition-colors">Our Story</a></li>
                <li><a href="#menu" className="hover:text-[#C9A050] transition-colors">Full Menu</a></li>
                <li><a href="#gallery" className="hover:text-[#C9A050] transition-colors">Photo Gallery</a></li>
                <li><a href="#contact" className="hover:text-[#C9A050] transition-colors">Contact</a></li>
              </ul>
            </div>

            {/* Specialties */}
            <div className="lg:col-span-2">
              <h4 className="font-display text-xs font-bold uppercase tracking-[0.2em] text-white mb-5">
                Specialties
              </h4>
              <ul className="space-y-2.5 text-sm text-white/55">
                <li><a href="#menu" className="hover:text-[#C9A050] transition-colors">Benne Masala Dose</a></li>
                <li><a href="#menu" className="hover:text-[#C9A050] transition-colors">Thatte &amp; Coconut Idli</a></li>
                <li><a href="#menu" className="hover:text-[#C9A050] transition-colors">Ghee Podi Mini Idli</a></li>
                <li><a href="#menu" className="hover:text-[#C9A050] transition-colors">Filter Coffee</a></li>
                <li><a href="#catering" className="hover:text-[#C9A050] transition-colors">Event Catering</a></li>
              </ul>
            </div>

            {/* Address Card */}
            <div className="lg:col-span-4">
              <h4 className="font-display text-xs font-bold uppercase tracking-[0.2em] text-white mb-5">
                Visit Our Cafe
              </h4>
              <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-5">
                <strong className="block text-sm font-bold text-white">
                  Cafe Bengaluru — Mahaveer Nagar
                </strong>
                <p className="mt-1.5 text-xs leading-relaxed text-white/55">
                  {BUSINESS_INFO.addressFull}
                </p>
                <div className="mt-3 flex flex-wrap items-center gap-4 text-xs font-semibold text-[#C9A050]">
                  <a href={`tel:${BUSINESS_INFO.phonePrimary.replace(/\s+/g, '')}`} className="tabular-nums hover:underline">
                    {BUSINESS_INFO.phonePrimary}
                  </a>
                  <a href={BUSINESS_INFO.mapsUrl} target="_blank" rel="noreferrer" className="hover:underline">
                    Google Maps →
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Gold Divider Rule */}
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
          <div
            className="h-px w-full"
            style={{
              background:
                'linear-gradient(90deg, rgba(201,160,80,0) 0%, rgba(201,160,80,0.4) 50%, rgba(201,160,80,0) 100%)',
            }}
          />
        </div>

        {/* Bottom Copyright Bar */}
        <div className="mx-auto flex max-w-[1200px] flex-col items-center justify-between gap-4 px-5 py-7 text-xs text-white/40 sm:flex-row sm:px-8">
          <p>&copy; 2026 Cafe Bengaluru, Raipur. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-4 text-[11px] font-semibold uppercase tracking-[0.12em]">
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="h-3.5 w-3.5 text-[#C9A050]" />
              Hygiene Focused
            </span>
            <span aria-hidden="true">·</span>
            <span className="inline-flex items-center gap-1.5">
              <Leaf className="h-3.5 w-3.5 text-[#C9A050]" />
              100% Pure Veg
            </span>
          </div>
        </div>
      </footer>
    </>
  );
}
