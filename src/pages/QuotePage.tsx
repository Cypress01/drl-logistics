import { useState } from 'react';
import { supabase } from '../lib/supabase';
import { ArrowLeft, Send, CheckCircle2, Loader2, User, Building2, Mail, Phone, Package } from 'lucide-react';

interface QuotePageProps {
  onNavigate: (page: 'home' | 'quote') => void;
}

const serviceTypes = [
  'Final Mile & Same-Day Delivery',
  'Scheduled Route & Distribution',
  'Specialty & White-Glove Logistics',
  'Medical, Government & Secure Delivery',
  'Other / Not Sure',
];

export default function QuotePage({ onNavigate }: QuotePageProps) {
  const [form, setForm] = useState({
    name: '',
    company: '',
    email: '',
    phone: '',
    serviceType: '',
    message: '',
  });
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorMsg, setErrorMsg] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('submitting');
    setErrorMsg('');

    try {
      const { error } = await supabase.from('leads').insert({
        name: form.name,
        company: form.company || null,
        email: form.email,
        phone: form.phone || null,
        service_type: form.serviceType || null,
        message: form.message || null,
      });

      if (error) throw error;

      setStatus('success');
    } catch (err) {
      setStatus('error');
      setErrorMsg(err instanceof Error ? err.message : 'Something went wrong. Please try again.');
    }
  };

  if (status === 'success') {
    return (
      <div className="relative overflow-hidden min-h-[70vh] flex items-center justify-center pt-24 pb-16">
        <div className="absolute inset-0 bg-gradient-to-br from-ctx-mist via-white to-ctx-haze"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-ctx-blue rounded-full opacity-[0.04] blur-[120px]"></div>

        <div className="relative z-10 max-w-3xl mx-auto px-6 text-center">
          <div className="inline-flex w-20 h-20 rounded-2xl bg-gradient-to-br from-ctx-blue to-ctx-bright items-center justify-center mb-8 shadow-[0_8px_32px_rgba(38,99,255,0.4)] animate-pulse-glow">
            <CheckCircle2 className="w-10 h-10 text-white" strokeWidth={2} />
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-ctx-navy mb-4">
            Thank You
          </h1>
          <p className="text-lg text-ctx-navy/60 mb-2 max-w-xl mx-auto">
            We've received your request and will contact you shortly.
          </p>
          <p className="text-base text-ctx-navy/50 mb-10 max-w-xl mx-auto">
            If your request is urgent, please use the contact details on this page to reach us directly.
          </p>
          <button
            onClick={() => onNavigate('home')}
            className="group inline-flex items-center justify-center gap-3 h-[52px] px-8 rounded-xl font-bold text-[15px] uppercase text-white bg-ctx-navy transition-all hover:shadow-[0_10px_24px_rgba(12,22,53,0.35)] hover:-translate-y-1"
          >
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            Return to Home
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="relative overflow-hidden pt-24 pb-16 md:pt-32 md:pb-24">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-ctx-mist via-white to-ctx-haze"></div>
      <div className="absolute top-1/4 right-1/4 w-[500px] h-[500px] bg-ctx-blue rounded-full opacity-[0.03] blur-[100px]"></div>
      <div className="absolute bottom-1/4 left-1/4 w-[400px] h-[400px] bg-ctx-blue rounded-full opacity-[0.03] blur-[100px]"></div>

      <div className="relative z-10 max-w-4xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-12">
          <p className="text-ctx-blue font-bold text-sm uppercase tracking-[0.2em] mb-4">
            Request a Quote
          </p>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-ctx-navy leading-tight mb-4">
            Tell us about your delivery needs
          </h1>
          <p className="text-lg text-ctx-navy/60 max-w-2xl mx-auto">
            And our team will follow up with a custom solution.
          </p>
        </div>

        {/* Form card */}
        <div className="bg-white border border-ctx-navy/8 rounded-3xl p-8 md:p-12 shadow-[0_8px_32px_rgba(12,22,53,0.08)]">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Name and Company */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-semibold text-ctx-navy mb-2">
                  Full Name *
                </label>
                <div className="relative">
                  <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-ctx-navy/40" />
                  <input
                    type="text"
                    name="name"
                    required
                    value={form.name}
                    onChange={handleChange}
                    className="w-full h-12 pl-12 pr-4 rounded-xl border border-ctx-navy/10 bg-ctx-mist/50 text-ctx-navy placeholder-ctx-navy/40 focus:outline-none focus:ring-2 focus:ring-ctx-blue focus:border-transparent transition-all"
                    placeholder="John Smith"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-semibold text-ctx-navy mb-2">
                  Company
                </label>
                <div className="relative">
                  <Building2 className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-ctx-navy/40" />
                  <input
                    type="text"
                    name="company"
                    value={form.company}
                    onChange={handleChange}
                    className="w-full h-12 pl-12 pr-4 rounded-xl border border-ctx-navy/10 bg-ctx-mist/50 text-ctx-navy placeholder-ctx-navy/40 focus:outline-none focus:ring-2 focus:ring-ctx-blue focus:border-transparent transition-all"
                    placeholder="Acme Inc."
                  />
                </div>
              </div>
            </div>

            {/* Email and Phone */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-semibold text-ctx-navy mb-2">
                  Email *
                </label>
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-ctx-navy/40" />
                  <input
                    type="email"
                    name="email"
                    required
                    value={form.email}
                    onChange={handleChange}
                    className="w-full h-12 pl-12 pr-4 rounded-xl border border-ctx-navy/10 bg-ctx-mist/50 text-ctx-navy placeholder-ctx-navy/40 focus:outline-none focus:ring-2 focus:ring-ctx-blue focus:border-transparent transition-all"
                    placeholder="john@acme.com"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-semibold text-ctx-navy mb-2">
                  Phone
                </label>
                <div className="relative">
                  <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-ctx-navy/40" />
                  <input
                    type="tel"
                    name="phone"
                    value={form.phone}
                    onChange={handleChange}
                    className="w-full h-12 pl-12 pr-4 rounded-xl border border-ctx-navy/10 bg-ctx-mist/50 text-ctx-navy placeholder-ctx-navy/40 focus:outline-none focus:ring-2 focus:ring-ctx-blue focus:border-transparent transition-all"
                    placeholder="(985) 498-8242"
                  />
                </div>
              </div>
            </div>

            {/* Service Type */}
            <div>
              <label className="block text-sm font-semibold text-ctx-navy mb-2">
                Service Type
              </label>
              <div className="relative">
                <Package className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-ctx-navy/40 pointer-events-none z-10" />
                <select
                  name="serviceType"
                  value={form.serviceType}
                  onChange={handleChange}
                  className="w-full h-12 pl-12 pr-4 rounded-xl border border-ctx-navy/10 bg-ctx-mist/50 text-ctx-navy focus:outline-none focus:ring-2 focus:ring-ctx-blue focus:border-transparent transition-all appearance-none cursor-pointer"
                >
                  <option value="">Select a service...</option>
                  {serviceTypes.map((s) => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Message */}
            <div>
              <label className="block text-sm font-semibold text-ctx-navy mb-2">
                Tell us about your delivery needs
              </label>
              <textarea
                name="message"
                rows={5}
                value={form.message}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-xl border border-ctx-navy/10 bg-ctx-mist/50 text-ctx-navy placeholder-ctx-navy/40 focus:outline-none focus:ring-2 focus:ring-ctx-blue focus:border-transparent transition-all resize-none"
                placeholder="Describe your delivery volume, frequency, locations, and any special requirements..."
              ></textarea>
            </div>

            {/* Error message */}
            {status === 'error' && (
              <div className="p-4 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm">
                {errorMsg}
              </div>
            )}

            {/* Submit */}
            <button
              type="submit"
              disabled={status === 'submitting'}
              className="group inline-flex items-center justify-center gap-3 w-full h-[52px] px-8 rounded-xl font-bold text-[15px] uppercase text-white bg-ctx-navy transition-all focus:outline-none focus:ring-2 focus:ring-ctx-blue focus:ring-offset-2 hover:shadow-[0_10px_24px_rgba(12,22,53,0.35)] hover:-translate-y-1 disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:translate-y-0"
            >
              {status === 'submitting' ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  Submitting...
                </>
              ) : (
                <>
                  <Send className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  Submit Request
                </>
              )}
            </button>
          </form>
        </div>

        {/* Back link */}
        <div className="text-center mt-8">
          <button
            onClick={() => onNavigate('home')}
            className="inline-flex items-center gap-2 text-ctx-navy/60 hover:text-ctx-blue transition-colors text-sm font-medium"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Home
          </button>
        </div>
      </div>
    </div>
  );
}
