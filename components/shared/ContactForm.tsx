'use client';

import { useState } from 'react';
import { Send, Loader2 } from 'lucide-react';

const subjects = [
  { value: 'booking', label: 'Booking Inquiry' },
  { value: 'general', label: 'General Inquiry' },
  { value: 'support', label: 'Customer Support' },
  { value: 'partnership', label: 'Partnership' },
  { value: 'feedback', label: 'Feedback' },
];

export default function ContactForm() {
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 2000));
    setLoading(false);
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="bg-bg-card border border-border rounded-2xl p-8 text-center">
        <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-success/10 flex items-center justify-center">
          <Send size={24} className="text-success" />
        </div>
        <h3 className="font-heading text-xl font-bold text-text mb-2">Message Sent!</h3>
        <p className="text-text-secondary">Thank you for reaching out. We will get back to you within 24 hours.</p>
        <button
          onClick={() => setSubmitted(false)}
          className="mt-6 px-6 py-2.5 bg-primary text-text-inverse rounded-xl text-sm font-medium hover:bg-primary-light transition-all cursor-pointer"
        >
          Send Another Message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="bg-bg-card border border-border rounded-2xl p-6 md:p-8 space-y-5">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div>
          <label className="text-sm font-medium text-text-secondary block mb-1.5">
            Name <span className="text-warning">*</span>
          </label>
          <input
            type="text"
            required
            placeholder="Your full name"
            className="w-full px-4 py-3 rounded-xl border border-border bg-bg text-text placeholder:text-text-muted focus:border-primary focus:ring-1 focus:ring-primary transition-all outline-none"
          />
        </div>
        <div>
          <label className="text-sm font-medium text-text-secondary block mb-1.5">
            Email <span className="text-warning">*</span>
          </label>
          <input
            type="email"
            required
            placeholder="your@email.com"
            className="w-full px-4 py-3 rounded-xl border border-border bg-bg text-text placeholder:text-text-muted focus:border-primary focus:ring-1 focus:ring-primary transition-all outline-none"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div>
          <label className="text-sm font-medium text-text-secondary block mb-1.5">Phone</label>
          <input
            type="tel"
            placeholder="+256 7XX XXX XXX"
            className="w-full px-4 py-3 rounded-xl border border-border bg-bg text-text placeholder:text-text-muted focus:border-primary focus:ring-1 focus:ring-primary transition-all outline-none"
          />
        </div>
        <div>
          <label className="text-sm font-medium text-text-secondary block mb-1.5">
            Subject <span className="text-warning">*</span>
          </label>
          <select
            required
            className="w-full px-4 py-3 rounded-xl border border-border bg-bg text-text focus:border-primary focus:ring-1 focus:ring-primary transition-all outline-none appearance-none cursor-pointer"
          >
            <option value="">Select a subject</option>
            {subjects.map((s) => (
              <option key={s.value} value={s.value}>{s.label}</option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label className="text-sm font-medium text-text-secondary block mb-1.5">
          Message <span className="text-warning">*</span>
        </label>
        <textarea
          required
          rows={5}
          placeholder="Tell us how we can help..."
          className="w-full px-4 py-3 rounded-xl border border-border bg-bg text-text placeholder:text-text-muted focus:border-primary focus:ring-1 focus:ring-primary transition-all outline-none resize-none"
        />
      </div>

      <button
        type="submit"
        disabled={loading}
        className="w-full md:w-auto inline-flex items-center justify-center gap-2 px-8 py-3 bg-primary text-text-inverse rounded-xl font-medium hover:bg-primary-light transition-all duration-300 active:scale-[0.97] disabled:opacity-60 cursor-pointer"
      >
        {loading ? (
          <>
            <Loader2 size={18} className="animate-spin" />
            Sending...
          </>
        ) : (
          <>
            <Send size={18} />
            Send Message
          </>
        )}
      </button>
    </form>
  );
}
