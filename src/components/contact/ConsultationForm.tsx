"use client";

import React, { useState } from "react";
import { SITE_CONFIG } from "@/data/site";

const ELECTRICITY_BILL_OPTIONS = [
  "Below ₹1,000",
  "₹1,000 – ₹2,000",
  "₹2,000 – ₹3,000",
  "₹3,000 – ₹5,000",
  "₹5,000 – ₹10,000",
  "Above ₹10,000",
] as const;

interface FormValues {
  fullName: string;
  pinCode: string;
  whatsappNumber: string;
  monthlyBill: string;
}

interface FormErrors {
  fullName?: string;
  pinCode?: string;
  whatsappNumber?: string;
  monthlyBill?: string;
}

interface CapturedInquiry extends FormValues {
  submittedAt: string;
  sourcePage: "/contact";
}

function validateIndianPinCode(value: string): boolean {
  return /^[1-9][0-9]{5}$/.test(value.trim());
}

function validateIndianWhatsApp(value: string): boolean {
  const normalized = value.replace(/[\s\-()]/g, "");
  return /^(?:\+?91)?[6-9]\d{9}$/.test(normalized);
}

export const ConsultationForm: React.FC = () => {
  const [values, setValues] = useState<FormValues>({
    fullName: "",
    pinCode: "",
    whatsappNumber: "",
    monthlyBill: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [capturedInquiry, setCapturedInquiry] = useState<CapturedInquiry | null>(
    null
  );

  const validate = (current: FormValues): FormErrors => {
    const next: FormErrors = {};
    if (!current.fullName.trim() || current.fullName.trim().length < 2) {
      next.fullName = "Please enter your full name.";
    }
    if (!current.pinCode.trim()) {
      next.pinCode = "Please enter your 6-digit PIN code.";
    } else if (!validateIndianPinCode(current.pinCode)) {
      next.pinCode = "Enter a valid 6-digit Indian PIN code.";
    }
    if (!current.whatsappNumber.trim()) {
      next.whatsappNumber = "Please enter your WhatsApp number.";
    } else if (!validateIndianWhatsApp(current.whatsappNumber)) {
      next.whatsappNumber =
        "Enter a valid 10-digit Indian mobile number (optional +91).";
    }
    if (!current.monthlyBill) {
      next.monthlyBill = "Please select your monthly electricity bill range.";
    }
    return next;
  };

  const handleChange = (field: keyof FormValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (capturedInquiry) {
      setCapturedInquiry(null);
    }
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isSubmitting) return;

    const validationErrors = validate(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setIsSubmitting(true);
    setErrors({});

    // No backend email/CRM API route is configured yet; capture validated
    // inquiry locally and present an honest direct-contact notice.
    const inquiry: CapturedInquiry = {
      fullName: values.fullName.trim(),
      pinCode: values.pinCode.trim(),
      whatsappNumber: values.whatsappNumber.trim(),
      monthlyBill: values.monthlyBill,
      submittedAt: new Date().toISOString(),
      sourcePage: "/contact",
    };

    setCapturedInquiry(inquiry);
    setIsSubmitting(false);
  };

  const inputBaseClass =
    "w-full h-12 px-4 rounded-xl bg-white text-sm text-[#102B50] placeholder:text-[#536171]/70 border transition-colors focus:outline-none focus:ring-2 focus:ring-[#102B50]/20";

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      {/* Field 01: Full Name */}
      <div>
        <label htmlFor="consultation-full-name" className="sr-only">
          Full Name *
        </label>
        <input
          id="consultation-full-name"
          name="fullName"
          type="text"
          required
          autoComplete="name"
          placeholder="Full Name *"
          value={values.fullName}
          onChange={(e) => handleChange("fullName", e.target.value)}
          aria-invalid={Boolean(errors.fullName)}
          aria-describedby={errors.fullName ? "error-full-name" : undefined}
          className={`${inputBaseClass} ${
            errors.fullName
              ? "border-red-600 focus:border-red-600"
              : "border-[#E8D8A5] focus:border-[#102B50]"
          }`}
        />
        {errors.fullName && (
          <p id="error-full-name" role="alert" className="mt-1.5 text-xs text-red-700 font-medium">
            {errors.fullName}
          </p>
        )}
      </div>

      {/* Field 02: PIN Code */}
      <div>
        <label htmlFor="consultation-pin-code" className="sr-only">
          PIN Code *
        </label>
        <input
          id="consultation-pin-code"
          name="pinCode"
          type="text"
          inputMode="numeric"
          maxLength={6}
          required
          autoComplete="postal-code"
          placeholder="PIN Code *"
          value={values.pinCode}
          onChange={(e) =>
            handleChange("pinCode", e.target.value.replace(/\D/g, "").slice(0, 6))
          }
          aria-invalid={Boolean(errors.pinCode)}
          aria-describedby={errors.pinCode ? "error-pin-code" : undefined}
          className={`${inputBaseClass} ${
            errors.pinCode
              ? "border-red-600 focus:border-red-600"
              : "border-[#E8D8A5] focus:border-[#102B50]"
          }`}
        />
        {errors.pinCode && (
          <p id="error-pin-code" role="alert" className="mt-1.5 text-xs text-red-700 font-medium">
            {errors.pinCode}
          </p>
        )}
      </div>

      {/* Field 03: WhatsApp Number */}
      <div>
        <label htmlFor="consultation-whatsapp" className="sr-only">
          WhatsApp Number *
        </label>
        <input
          id="consultation-whatsapp"
          name="whatsappNumber"
          type="tel"
          inputMode="tel"
          required
          autoComplete="tel"
          placeholder="WhatsApp Number *"
          value={values.whatsappNumber}
          onChange={(e) => handleChange("whatsappNumber", e.target.value)}
          aria-invalid={Boolean(errors.whatsappNumber)}
          aria-describedby={errors.whatsappNumber ? "error-whatsapp" : undefined}
          className={`${inputBaseClass} ${
            errors.whatsappNumber
              ? "border-red-600 focus:border-red-600"
              : "border-[#E8D8A5] focus:border-[#102B50]"
          }`}
        />
        {errors.whatsappNumber && (
          <p id="error-whatsapp" role="alert" className="mt-1.5 text-xs text-red-700 font-medium">
            {errors.whatsappNumber}
          </p>
        )}
      </div>

      {/* Field 04: Monthly Electricity Bill */}
      <div>
        <label htmlFor="consultation-bill" className="sr-only">
          Monthly Electricity Bill *
        </label>
        <div className="relative">
          <select
            id="consultation-bill"
            name="monthlyBill"
            required
            value={values.monthlyBill}
            onChange={(e) => handleChange("monthlyBill", e.target.value)}
            aria-invalid={Boolean(errors.monthlyBill)}
            aria-describedby={errors.monthlyBill ? "error-bill" : undefined}
            className={`${inputBaseClass} appearance-none pr-10 ${
              values.monthlyBill ? "text-[#102B50]" : "text-[#536171]/70"
            } ${
              errors.monthlyBill
                ? "border-red-600 focus:border-red-600"
                : "border-[#E8D8A5] focus:border-[#102B50]"
            }`}
          >
            <option value="" disabled>
              Monthly Electricity Bill *
            </option>
            {ELECTRICITY_BILL_OPTIONS.map((option) => (
              <option key={option} value={option} className="text-[#102B50]">
                {option}
              </option>
            ))}
          </select>
          <span
            aria-hidden="true"
            className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-[#536171]"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="6 9 12 15 18 9" />
            </svg>
          </span>
        </div>
        {errors.monthlyBill && (
          <p id="error-bill" role="alert" className="mt-1.5 text-xs text-red-700 font-medium">
            {errors.monthlyBill}
          </p>
        )}
      </div>

      {/* Submit Button */}
      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full h-12 rounded-xl bg-[#102B50] hover:bg-[#0B1F3A] disabled:opacity-60 text-white font-semibold text-sm sm:text-base transition-colors shadow-sm focus:outline-none focus:ring-2 focus:ring-[#102B50]/40 cursor-pointer"
      >
        {isSubmitting ? "Validating..." : "Book a Free Consultation"}
      </button>

      {/* Honest Backend Status Notice (no fake submission) */}
      {capturedInquiry && (
        <div
          role="status"
          aria-live="polite"
          className="p-4 rounded-xl bg-[#FFF0B8]/70 border border-[#E8D8A5] text-xs text-[#102B50] space-y-2"
        >
          <p className="font-semibold">
            Online form submission is not yet connected to a live backend.
          </p>
          <p className="text-[#536171] leading-relaxed">
            Your details ({capturedInquiry.fullName}, PIN {capturedInquiry.pinCode}, WhatsApp{" "}
            {capturedInquiry.whatsappNumber}, {capturedInquiry.monthlyBill}) have been validated.
            Please reach our team directly to complete your booking:
          </p>
          <div className="flex flex-wrap gap-3 pt-1 font-semibold">
            <a
              href={SITE_CONFIG.secondaryPhone.href}
              className="text-[#102B50] underline hover:text-[#EAA900]"
            >
              Call {SITE_CONFIG.secondaryPhone.display}
            </a>
            <span className="text-[#536171]/40">•</span>
            <a
              href={SITE_CONFIG.emailHref}
              className="text-[#102B50] underline hover:text-[#EAA900]"
            >
              {SITE_CONFIG.email}
            </a>
          </div>
        </div>
      )}
    </form>
  );
};

export default ConsultationForm;

