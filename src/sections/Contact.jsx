import React, { useState, useRef, memo } from 'react';
import emailjs from '@emailjs/browser';
import {
  Sparkles,
  Mail,
  Phone,
  MapPin,
  Send,
  AlertCircle,
  Loader2,
  ArrowUpRight,
  Copy,
  Check,
} from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '../components/SocialIcons';
import { personalInfo, navigationLinks } from '../data/portfolio';
import { useScrollReveal } from '../hooks/useScrollReveal';

export default memo(function Contact() {
  const formRef = useRef(null);
  const infoRef = useScrollReveal();
  const formContainerRef = useScrollReveal();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const [status, setStatus] = useState('idle');
  const [errorMessage, setErrorMessage] = useState('');
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = async (e) => {
    e.preventDefault();
    e.stopPropagation();
    try {
      await navigator.clipboard.writeText(personalInfo.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      // Clipboard API fallback ignored if unavailable
    }
  };

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleMailtoFallback = (reason = '') => {
    const encodedSubject = encodeURIComponent(
      formData.subject || `Message from ${formData.name || 'Portfolio Visitor'}`
    );
    const encodedBody = encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
    );
    const mailtoUrl = `mailto:${personalInfo.email}?subject=${encodedSubject}&body=${encodedBody}`;

    window.location.href = mailtoUrl;
    setStatus('fallback');
    setErrorMessage(reason || 'Redirected to your email client to send directly.');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

    if (
      !serviceId ||
      !templateId ||
      !publicKey ||
      serviceId === 'your_service_id_here' ||
      publicKey === 'your_public_key_here'
    ) {
      handleMailtoFallback('EmailJS keys not configured yet. Opening your email app...');
      return;
    }

    setStatus('loading');
    setErrorMessage('');

    try {
      await emailjs.send(
        serviceId,
        templateId,
        {
          from_name: formData.name,
          from_email: formData.email,
          reply_to: formData.email,
          subject: formData.subject || `Portfolio Message from ${formData.name}`,
          message: formData.message,
          to_name: personalInfo.name,
        },
        publicKey
      );

      setStatus('success');
      setFormData({ name: '', email: '', subject: '', message: '' });
    } catch (err) {
      console.error('EmailJS Error:', err);
      handleMailtoFallback(
        'Direct delivery encountered an issue. Redirecting to your mail client...'
      );
    }
  };

  return (
    <section id="contact" className="relative pt-14 pb-10 px-4 sm:px-6 lg:px-8 overflow-hidden">
      <div className="max-w-6xl mx-auto space-y-10">
        {/* Section Header */}
        <div className="text-center sm:text-left space-y-2">
          <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-indigo-600 dark:text-cyan-400 uppercase">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Get In Touch</span>
          </div>
          <div>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white section-title-wrap">
              Contact Me
            </h2>
          </div>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 max-w-xl pt-2">
            Have an internship or role in AI/ML or Full-Stack Development, an exciting project, or
            want to connect? Send a message or reach out directly!
          </p>
        </div>

        {/* Contact Grid: Info Cards (5 cols) & Form (7 cols) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Direct Info Cards (5 cols) */}
          <div ref={infoRef} className="reveal-group-stagger lg:col-span-5 space-y-4">
            {/* Email Card with Quick Copy */}
            <div className="reveal-child glass-card glass-card-hover rounded-2xl p-5 flex items-center gap-4 group">
              <a
                href={`mailto:${personalInfo.email}`}
                className="flex items-center gap-4 flex-1 min-w-0"
              >
                <div className="p-3 rounded-xl bg-indigo-100 text-indigo-600 dark:bg-indigo-500/15 dark:text-indigo-300 group-hover:bg-indigo-600 group-hover:text-white transition-colors shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs uppercase font-semibold text-slate-500 dark:text-slate-400">
                    Email
                  </p>
                  <p className="text-sm sm:text-base font-semibold text-slate-900 dark:text-white truncate group-hover:text-indigo-600 dark:group-hover:text-cyan-300 transition-colors">
                    {personalInfo.email}
                  </p>
                </div>
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-slate-100 hover:bg-indigo-50 dark:bg-[#0D1122] dark:hover:bg-indigo-500/20 text-slate-600 hover:text-indigo-600 dark:text-slate-300 dark:hover:text-cyan-300 border border-slate-200 dark:border-indigo-500/25 transition-colors shrink-0 cursor-pointer"
                aria-label="Copy email address"
                title="Copy email address"
              >
                {copiedEmail ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-500" />
                    <span className="text-emerald-600 dark:text-emerald-400">Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span className="hidden sm:inline">Copy</span>
                  </>
                )}
              </button>
            </div>

            {/* Phone Card */}
            <a
              href={`tel:${personalInfo.phone}`}
              className="reveal-child glass-card glass-card-hover rounded-2xl p-5 flex items-center gap-4 group block"
            >
              <div className="p-3 rounded-xl bg-cyan-100 text-cyan-700 dark:bg-cyan-500/15 dark:text-cyan-300 group-hover:bg-cyan-600 group-hover:text-white transition-colors">
                <Phone className="w-5 h-5" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs uppercase font-semibold text-slate-500 dark:text-slate-400">
                  Phone
                </p>
                <p className="text-sm sm:text-base font-semibold text-slate-900 dark:text-white truncate group-hover:text-cyan-600 dark:group-hover:text-cyan-300 transition-colors">
                  {personalInfo.phone}
                </p>
              </div>
              <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-cyan-600 dark:group-hover:text-cyan-300 transition-colors" />
            </a>

            {/* Location Card */}
            <div className="reveal-child glass-card rounded-2xl p-5 flex items-center gap-4">
              <div className="p-3 rounded-xl bg-violet-100 text-violet-600 dark:bg-violet-500/15 dark:text-violet-300">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs uppercase font-semibold text-slate-500 dark:text-slate-400">
                  Location
                </p>
                <p className="text-sm sm:text-base font-semibold text-slate-900 dark:text-white">
                  {personalInfo.location}
                </p>
              </div>
            </div>

            {/* Social Network Cards */}
            <div className="reveal-child pt-2 grid grid-cols-2 gap-3">
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-card glass-card-hover rounded-2xl p-4 flex items-center justify-between group"
              >
                <div className="flex items-center gap-2.5">
                  <LinkedinIcon className="w-4 h-4 text-indigo-600 dark:text-cyan-400" />
                  <span className="text-xs font-bold text-slate-900 dark:text-white">LinkedIn</span>
                </div>
                <ArrowUpRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-indigo-600 dark:group-hover:text-cyan-300 transition-colors" />
              </a>

              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-card glass-card-hover rounded-2xl p-4 flex items-center justify-between group"
              >
                <div className="flex items-center gap-2.5">
                  <GithubIcon className="w-4 h-4 text-indigo-600 dark:text-cyan-400" />
                  <span className="text-xs font-bold text-slate-900 dark:text-white">GitHub</span>
                </div>
                <ArrowUpRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-indigo-600 dark:group-hover:text-cyan-300 transition-colors" />
              </a>
            </div>
          </div>

          {/* Right Column: Contact Form (7 cols) */}
          <div ref={formContainerRef} className="reveal-item lg:col-span-7">
            <div className="glass-card rounded-3xl overflow-hidden relative">
              <div className="h-1.5 w-full bg-gradient-to-r from-indigo-600 via-violet-500 to-cyan-400" />
              <div className="p-5 sm:p-6">
                <h3 className="font-heading text-xl font-bold text-slate-900 dark:text-white mb-2">
                  Send a Message
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mb-6">
                  Fill in the form below and I&apos;ll get back to you as soon as possible.
                </p>

                <form ref={formRef} onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Name */}
                    <div className="space-y-1.5">
                      <label
                        htmlFor="name"
                        className="text-xs font-semibold text-slate-600 dark:text-slate-300"
                      >
                        Your Name <span className="text-indigo-600 dark:text-cyan-400">*</span>
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Jane Doe"
                        className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-[#0D1122] border border-slate-200 dark:border-indigo-500/25 text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 text-sm focus:outline-none focus:border-indigo-500 dark:focus:border-cyan-400 focus:ring-2 focus:ring-indigo-500/20 dark:focus:ring-cyan-400/20 transition-all"
                      />
                    </div>

                    {/* Email */}
                    <div className="space-y-1.5">
                      <label
                        htmlFor="email"
                        className="text-xs font-semibold text-slate-600 dark:text-slate-300"
                      >
                        Your Email <span className="text-indigo-600 dark:text-cyan-400">*</span>
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="jane@example.com"
                        className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-[#0D1122] border border-slate-200 dark:border-indigo-500/25 text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 text-sm focus:outline-none focus:border-indigo-500 dark:focus:border-cyan-400 focus:ring-2 focus:ring-indigo-500/20 dark:focus:ring-cyan-400/20 transition-all"
                      />
                    </div>
                  </div>

                  {/* Subject */}
                  <div className="space-y-1.5">
                    <label
                      htmlFor="subject"
                      className="text-xs font-semibold text-slate-600 dark:text-slate-300"
                    >
                      Subject
                    </label>
                    <input
                      type="text"
                      id="subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      placeholder="Entry-Level Role / Collaboration Inquiry"
                      className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-[#0D1122] border border-slate-200 dark:border-indigo-500/25 text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 text-sm focus:outline-none focus:border-indigo-500 dark:focus:border-cyan-400 focus:ring-2 focus:ring-indigo-500/20 dark:focus:ring-cyan-400/20 transition-all"
                    />
                  </div>

                  {/* Message */}
                  <div className="space-y-1.5">
                    <label
                      htmlFor="message"
                      className="text-xs font-semibold text-slate-600 dark:text-slate-300"
                    >
                      Message <span className="text-indigo-600 dark:text-cyan-400">*</span>
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      required
                      rows={4}
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Hello Maryam, I came across your portfolio and would love to discuss..."
                      className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-[#0D1122] border border-slate-200 dark:border-indigo-500/25 text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 text-sm focus:outline-none focus:border-indigo-500 dark:focus:border-cyan-400 focus:ring-2 focus:ring-indigo-500/20 dark:focus:ring-cyan-400/20 transition-all resize-none"
                    />
                  </div>

                  {/* Status Messages */}
                  {status === 'success' && (
                    <div className="p-3.5 rounded-xl bg-emerald-50 dark:bg-emerald-500/15 border border-emerald-200 dark:border-emerald-500/30 flex items-center gap-3 text-xs sm:text-sm text-emerald-700 dark:text-emerald-300">
                      <svg
                        className="w-5 h-5 text-emerald-500 dark:text-emerald-400 shrink-0"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.5"
                      >
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                      <span>
                        Thank you! Your message has been sent successfully. I&apos;ll get back to
                        you shortly.
                      </span>
                    </div>
                  )}

                  {status === 'fallback' && (
                    <div className="p-3.5 rounded-xl bg-indigo-50 dark:bg-indigo-500/20 border border-indigo-200 dark:border-indigo-400/40 flex items-center gap-3 text-xs sm:text-sm text-indigo-700 dark:text-cyan-300">
                      <svg
                        className="w-5 h-5 text-indigo-600 dark:text-cyan-300 shrink-0"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.5"
                      >
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                      <span>
                        {errorMessage || 'Email draft opened in your default email application.'}
                      </span>
                    </div>
                  )}

                  {status === 'error' && (
                    <div className="p-3.5 rounded-xl bg-rose-50 dark:bg-rose-500/15 border border-rose-200 dark:border-rose-500/30 flex items-center gap-3 text-xs sm:text-sm text-rose-700 dark:text-rose-300">
                      <AlertCircle className="w-5 h-5 text-rose-500 dark:text-rose-400 shrink-0" />
                      <span>
                        {errorMessage || 'Something went wrong. Please email me directly.'}
                      </span>
                    </div>
                  )}

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={status === 'loading'}
                    className="w-full py-3.5 px-6 rounded-xl font-semibold text-sm text-white bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 shadow-lg shadow-indigo-500/25 transition-all hover:-translate-y-0.5 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 cursor-pointer"
                  >
                    {status === 'loading' ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>Sending Message...</span>
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        <span>Send Message</span>
                      </>
                    )}
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <footer className="pt-12 mt-12 border-t border-slate-200/80 dark:border-indigo-500/15 text-center space-y-4">
          <div className="flex flex-wrap items-center justify-center gap-6 text-xs font-medium text-slate-600 dark:text-slate-400">
            {navigationLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="hover:text-indigo-600 dark:hover:text-cyan-300 transition-colors"
              >
                {link.name}
              </a>
            ))}
          </div>

          <p className="text-xs text-slate-500 dark:text-slate-400">
            &copy; 2026 {personalInfo.name}. All rights reserved.
          </p>
        </footer>
      </div>
    </section>
  );
});
