'use client';

import React, { useEffect, useMemo, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  Briefcase,
  Building2,
  CheckCircle2,
  Cpu,
  Loader2,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
  User,
  X,
} from 'lucide-react';
import { useAuth } from '@/providers/AuthProvider';
import api from '@/lib/api';

export interface ConsultationProductInfo {
  id: string;
  title: string;
  type: string;
  category: string;
  lead: string;
  features?: string[];
  ctaLabel?: string;
}

interface ProductConsultationModalProps {
  open: boolean;
  onClose: () => void;
  product: ConsultationProductInfo;
}

const COUNTRY_CODES = [
  { code: '+91', label: '+91 (IN)' },
  { code: '+1', label: '+1 (US/CA)' },
  { code: '+44', label: '+44 (UK)' },
  { code: '+49', label: '+49 (DE)' },
  { code: '+65', label: '+65 (SG)' },
  { code: '+971', label: '+971 (AE)' },
  { code: '+81', label: '+81 (JP)' },
  { code: '+61', label: '+61 (AU)' },
  { code: '+82', label: '+82 (KR)' },
  { code: '+33', label: '+33 (FR)' },
  { code: '+39', label: '+39 (IT)' },
  { code: '+31', label: '+31 (NL)' },
  { code: '+41', label: '+41 (CH)' },
  { code: '+46', label: '+46 (SE)' },
  { code: '+86', label: '+86 (CN)' },
  { code: '+60', label: '+60 (MY)' },
  { code: '+966', label: '+966 (SA)' },
];

function formatProductDescription(lead: string): string {
  const cleaned = lead.replace(/^What\s+Is\s+[^?\n]+\?\s*/i, '').trim();
  return cleaned || lead.trim();
}

export default function ProductConsultationModal({
  open,
  onClose,
  product,
}: ProductConsultationModalProps) {
  const { user, profile } = useAuth();
  const [mounted, setMounted] = useState(false);

  const productDescription = useMemo(
    () => formatProductDescription(product.lead),
    [product.lead]
  );

  const [formData, setFormData] = useState({
    name: '',
    companyName: '',
    email: '',
    phoneCountryCode: '+91',
    phone: '',
    designation: '',
    location: '',
    requirements: '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!open) return;

    setErrors({});
    setSubmitError('');
    setSubmittedRef(null);

    if (user || profile) {
      const locationText = [profile?.city, profile?.country].filter(Boolean).join(', ');
      setFormData((prev) => ({
        ...prev,
        name: prev.name || profile?.name || user?.name || '',
        companyName: prev.companyName || profile?.companyName || '',
        email: prev.email || user?.email || '',
        phoneCountryCode: profile?.phoneCountryCode || prev.phoneCountryCode || '+91',
        phone: prev.phone || profile?.phone || '',
        designation: prev.designation || profile?.designation || '',
        location: prev.location || locationText || '',
      }));
    }
  }, [open, product.id, user, profile]);

  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !submitting) {
        onClose();
      }
    };

    const previousBodyOverflow = document.body.style.overflow;
    const previousHtmlOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = 'hidden';
    document.documentElement.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousBodyOverflow;
      document.documentElement.style.overflow = previousHtmlOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [open, submitting, onClose]);

  const updateField = (field: keyof typeof formData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const validate = () => {
    const nextErrors: Record<string, string> = {};

    if (!formData.name.trim()) nextErrors.name = 'Please enter your full name.';
    if (!formData.companyName.trim()) nextErrors.companyName = 'Please enter your company name.';
    if (!formData.email.trim()) {
      nextErrors.email = 'Please enter your email ID.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }

    const digitsOnly = formData.phone.replace(/[^\d]/g, '');
    if (!formData.phone.trim()) {
      nextErrors.phone = 'Please enter your phone number.';
    } else if (digitsOnly.length < 6 || digitsOnly.length > 15) {
      nextErrors.phone = 'Enter a valid 6–15 digit phone number.';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError('');
    if (!validate()) return;

    setSubmitting(true);
    try {
      const { data: result } = await api.post('/consultations', {
        ...formData,
        productId: product.id,
        productName: product.title,
        productType: product.type,
        productCategory: product.category,
        productDescription,
      });

      if (!result?.success) {
        setSubmitError(result?.error || result?.message || 'Could not schedule consultation. Please try again.');
        return;
      }

      setSubmittedRef(result.referenceId || result.data?.consultation?.referenceId || 'VST-CONSULT');
    } catch (err: any) {
      const apiMsg =
        err?.response?.data?.message ||
        err?.response?.data?.error;
      setSubmitError(apiMsg || 'Network error while submitting request. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleResetAndClose = () => {
    setSubmittedRef(null);
    setSubmitError('');
    setErrors({});
    onClose();
  };

  if (!mounted) return null;

  return createPortal(
    <AnimatePresence>
      {open && (
        <div
          data-lenis-prevent="true"
          className="fixed inset-0 z-[120] flex items-center justify-center p-3 sm:p-6 overscroll-contain"
          role="dialog"
          aria-modal="true"
          aria-labelledby="consultation-modal-title"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => !submitting && onClose()}
            className="fixed inset-0 bg-[#0B2340]/70 backdrop-blur-sm overscroll-contain"
          />

          {/* Modal Panel */}
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
            data-lenis-prevent="true"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
            className="relative z-10 w-full max-w-2xl max-h-[92vh] overflow-y-auto overscroll-contain no-scrollbar bg-white border border-slate-300 shadow-2xl text-[#0B2340]"
          >
            {/* Accent Top Rule */}
            <div className="h-1.5 w-full bg-[#E7651A]" />

            {/* Header */}
            <div className="flex items-start justify-between gap-4 px-6 sm:px-8 pt-6 pb-4 border-b border-slate-200 bg-[#F8FAFC]">
              <div>
                <div className="flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#E7651A]">
                  <Cpu className="w-3.5 h-3.5" />
                  <span>{product.ctaLabel || 'Schedule Technical Consultation'}</span>
                </div>
                <h2
                  id="consultation-modal-title"
                  className="text-xl sm:text-2xl font-black tracking-tight text-[#0B2340] mt-1"
                >
                  {product.title} — Technical Enquiry
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 mt-1">
                  Share your contact details and system requirements. Our engineering specialist will connect with you directly.
                </p>
              </div>
              <button
                type="button"
                onClick={() => !submitting && onClose()}
                aria-label="Close modal"
                className="p-2 text-slate-500 hover:text-[#0B2340] hover:bg-slate-200/70 transition-colors shrink-0 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {submittedRef ? (
              /* Confirmation State */
              <div className="p-6 sm:p-8 text-center">
                <div className="w-16 h-16 mx-auto mb-4 bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-600">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <span className="inline-block px-3 py-1 bg-[#0B2340] text-white text-[11px] font-mono font-bold tracking-wider uppercase mb-3">
                  REF: {submittedRef}
                </span>
                <h3 className="text-2xl font-black text-[#0B2340] mb-2">
                  Consultation Request Received
                </h3>
                <p className="text-sm text-slate-600 max-w-md mx-auto mb-6 leading-relaxed">
                  Thank you, <span className="font-bold text-[#0B2340]">{formData.name}</span>. Our engineers have logged your enquiry for{' '}
                  <span className="font-bold text-[#0B2340]">{product.title}</span> and will contact you shortly.
                </p>

                <div className="bg-[#F8FAFC] border border-slate-200 p-4 text-left text-xs sm:text-sm space-y-2 mb-6 max-w-lg mx-auto">
                  <div className="flex justify-between gap-4 border-b border-slate-200 pb-2">
                    <span className="text-slate-500 font-semibold">Selected Product</span>
                    <span className="font-bold text-[#0B2340] text-right">{product.title}</span>
                  </div>
                  <div className="flex justify-between gap-4 border-b border-slate-200 pb-2">
                    <span className="text-slate-500 font-semibold">Company</span>
                    <span className="font-semibold text-[#0B2340] text-right">{formData.companyName}</span>
                  </div>
                  <div className="flex justify-between gap-4 border-b border-slate-200 pb-2">
                    <span className="text-slate-500 font-semibold">Email</span>
                    <span className="font-semibold text-[#0B2340] text-right">{formData.email}</span>
                  </div>
                  <div className="flex justify-between gap-4">
                    <span className="text-slate-500 font-semibold">Phone</span>
                    <span className="font-semibold text-[#0B2340] text-right">
                      {formData.phoneCountryCode} {formData.phone}
                    </span>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-center gap-3">
                  <button
                    type="button"
                    onClick={handleResetAndClose}
                    className="px-7 py-3 bg-[#0B2340] hover:bg-[#E7651A] text-white text-xs font-extrabold uppercase tracking-[0.14em] transition-colors cursor-pointer"
                  >
                    Done
                  </button>
                  <button
                    type="button"
                    onClick={() => setSubmittedRef(null)}
                    className="px-6 py-3 border border-slate-300 hover:border-[#0B2340] text-[#0B2340] text-xs font-extrabold uppercase tracking-[0.14em] transition-colors cursor-pointer"
                  >
                    Edit / Send Another
                  </button>
                </div>
              </div>
            ) : (
              /* Form Body */
              <form onSubmit={handleSubmit} className="p-6 sm:p-8 space-y-5">
                {/* Selected Product Card (Name + Description) */}
                <div className="border border-slate-200 bg-[#F4F6F9] p-4 border-l-4 border-l-[#E7651A]">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                    <span className="text-[10px] font-extrabold uppercase tracking-[0.16em] text-[#E7651A]">
                      Selected Product
                    </span>
                    <span className="text-[11px] font-semibold text-slate-600">
                      {product.category} · {product.type}
                    </span>
                  </div>
                  <div className="text-base sm:text-lg font-black text-[#0B2340]">
                    {product.title}
                  </div>
                  <p className="text-xs sm:text-[13px] text-slate-600 leading-relaxed mt-1 line-clamp-3">
                    {productDescription}
                  </p>
                  {product.features && product.features.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 mt-3">
                      {product.features.slice(0, 4).map((feat, idx) => (
                        <span
                          key={idx}
                          className="text-[10px] font-semibold px-2 py-0.5 bg-white border border-slate-200 text-slate-700"
                        >
                          {feat}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                {/* Name & Company Name */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-extrabold uppercase tracking-wider text-[#0B2340] mb-1.5">
                      Full Name <span className="text-[#E7651A]">*</span>
                    </label>
                    <div className="relative">
                      <User className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <input
                        type="text"
                        value={formData.name}
                        onChange={(e) => updateField('name', e.target.value)}
                        placeholder="e.g. Karthik Subramanian"
                        className="w-full pl-9 pr-3 py-2.5 text-sm border border-slate-300 bg-white focus:outline-none focus:border-[#E7651A] focus:ring-1 focus:ring-[#E7651A]"
                      />
                    </div>
                    {errors.name && (
                      <p className="text-xs text-red-600 font-medium mt-1">{errors.name}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-xs font-extrabold uppercase tracking-wider text-[#0B2340] mb-1.5">
                      Company Name <span className="text-[#E7651A]">*</span>
                    </label>
                    <div className="relative">
                      <Building2 className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <input
                        type="text"
                        value={formData.companyName}
                        onChange={(e) => updateField('companyName', e.target.value)}
                        placeholder="e.g. Acme Test Systems Pvt Ltd"
                        className="w-full pl-9 pr-3 py-2.5 text-sm border border-slate-300 bg-white focus:outline-none focus:border-[#E7651A] focus:ring-1 focus:ring-[#E7651A]"
                      />
                    </div>
                    {errors.companyName && (
                      <p className="text-xs text-red-600 font-medium mt-1">{errors.companyName}</p>
                    )}
                  </div>
                </div>

                {/* Email ID & Phone Number with Country Code */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-extrabold uppercase tracking-wider text-[#0B2340] mb-1.5">
                      Mail ID (Work Email) <span className="text-[#E7651A]">*</span>
                    </label>
                    <div className="relative">
                      <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <input
                        type="email"
                        value={formData.email}
                        onChange={(e) => updateField('email', e.target.value)}
                        placeholder="name@company.com"
                        className="w-full pl-9 pr-3 py-2.5 text-sm border border-slate-300 bg-white focus:outline-none focus:border-[#E7651A] focus:ring-1 focus:ring-[#E7651A]"
                      />
                    </div>
                    {errors.email && (
                      <p className="text-xs text-red-600 font-medium mt-1">{errors.email}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-xs font-extrabold uppercase tracking-wider text-[#0B2340] mb-1.5">
                      Phone Number <span className="text-[#E7651A]">*</span>
                    </label>
                    <div className="flex">
                      <select
                        aria-label="Country code"
                        value={formData.phoneCountryCode}
                        onChange={(e) => updateField('phoneCountryCode', e.target.value)}
                        className="px-2.5 py-2.5 text-xs font-bold border border-r-0 border-slate-300 bg-slate-100 text-[#0B2340] focus:outline-none focus:border-[#E7651A]"
                      >
                        {COUNTRY_CODES.map((c) => (
                          <option key={c.code} value={c.code}>
                            {c.label}
                          </option>
                        ))}
                      </select>
                      <div className="relative flex-1">
                        <Phone className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                        <input
                          type="tel"
                          value={formData.phone}
                          onChange={(e) => updateField('phone', e.target.value)}
                          placeholder="98765 43210"
                          className="w-full pl-9 pr-3 py-2.5 text-sm border border-slate-300 bg-white focus:outline-none focus:border-[#E7651A] focus:ring-1 focus:ring-[#E7651A]"
                        />
                      </div>
                    </div>
                    {errors.phone && (
                      <p className="text-xs text-red-600 font-medium mt-1">{errors.phone}</p>
                    )}
                  </div>
                </div>

                {/* Additional Technical Consultation Details */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-extrabold uppercase tracking-wider text-[#0B2340] mb-1.5">
                      Designation / Role
                    </label>
                    <div className="relative">
                      <Briefcase className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <input
                        type="text"
                        value={formData.designation}
                        onChange={(e) => updateField('designation', e.target.value)}
                        placeholder="e.g. Test Engineering Lead"
                        className="w-full pl-9 pr-3 py-2.5 text-sm border border-slate-300 bg-white focus:outline-none focus:border-[#E7651A] focus:ring-1 focus:ring-[#E7651A]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-extrabold uppercase tracking-wider text-[#0B2340] mb-1.5">
                      City / Country
                    </label>
                    <div className="relative">
                      <MapPin className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <input
                        type="text"
                        value={formData.location}
                        onChange={(e) => updateField('location', e.target.value)}
                        placeholder="e.g. Chennai, India"
                        className="w-full pl-9 pr-3 py-2.5 text-sm border border-slate-300 bg-white focus:outline-none focus:border-[#E7651A] focus:ring-1 focus:ring-[#E7651A]"
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-extrabold uppercase tracking-wider text-[#0B2340] mb-1.5">
                    Application Requirements &amp; Technical Notes
                  </label>
                  <div className="relative">
                    <MessageSquare className="w-4 h-4 text-slate-400 absolute left-3 top-3 pointer-events-none" />
                    <textarea
                      rows={3}
                      value={formData.requirements}
                      onChange={(e) => updateField('requirements', e.target.value)}
                      placeholder={`Share sensor types, channel counts, sampling rate, interfaces (USB/Ethernet/CAN), or software integration goals for ${product.title}...`}
                      className="w-full pl-9 pr-3 py-2.5 text-sm border border-slate-300 bg-white focus:outline-none focus:border-[#E7651A] focus:ring-1 focus:ring-[#E7651A] resize-y"
                    />
                  </div>
                </div>

                {submitError && (
                  <div className="p-3 bg-red-50 border border-red-200 text-xs font-semibold text-red-700">
                    {submitError}
                  </div>
                )}

                {/* Actions */}
                <div className="flex flex-col-reverse sm:flex-row sm:items-center sm:justify-between gap-3 pt-2 border-t border-slate-200">
                  <button
                    type="button"
                    onClick={() => !submitting && onClose()}
                    className="px-5 py-3 border border-slate-300 hover:border-[#0B2340] text-slate-700 hover:text-[#0B2340] text-xs font-extrabold uppercase tracking-[0.12em] transition-colors cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-[#0B2340] hover:bg-[#E7651A] disabled:opacity-60 text-white text-xs sm:text-sm font-extrabold uppercase tracking-[0.12em] transition-colors cursor-pointer"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>Submitting Request...</span>
                      </>
                    ) : (
                      <>
                        <span>Submit Consultation Request</span>
                        <ArrowUpRight className="w-4 h-4" />
                      </>
                    )}
                  </button>
                </div>
              </form>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>,
    document.body
  );
}
