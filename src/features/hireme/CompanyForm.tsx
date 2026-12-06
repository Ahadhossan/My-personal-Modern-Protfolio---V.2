"use client";

import React, { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  type Variants,
} from "framer-motion";
import {
  AlertCircle,
  ArrowRight,
  BriefcaseBusiness,
  Building2,
  DollarSign,
  FileText,
  Loader2,
  Mail,
  MapPin,
  Paperclip,
  Send,
  Trash2,
  User,
} from "lucide-react";

// ============================================================
// EMAILJS, CLOUDINARY & GMAIL CONFIG
// ============================================================

const EMAILJS_SERVICE_ID = "service_7hc6uli";
const EMAILJS_TEMPLATE_ID = "template_fni6mgr";
const EMAILJS_PUBLIC_KEY = "a8W05Bi3SM5Z8J3au";
const CONTACT_EMAIL = "ahadm3016@gmail.com";

const CLOUDINARY_CLOUD_NAME = "s6obxmjm";
const CLOUDINARY_UPLOAD_PRESET = "portfolio_docs";
const MAX_FILE_SIZE_BYTES = 10 * 1024 * 1024; // 10 MB

const buildGmailComposeUrl = ({
  to,
  subject,
  body,
}: {
  to: string;
  subject?: string;
  body?: string;
}) => {
  const params = new URLSearchParams({
    view: "cm",
    fs: "1",
    to,
    ...(subject ? { su: subject } : {}),
    ...(body ? { body } : {}),
  });

  return `https://mail.google.com/mail/?${params.toString()}`;
};

const GMAIL_COMPOSE_URL = buildGmailComposeUrl({
  to: CONTACT_EMAIL,
  subject: "Role / Opportunity Inquiry",
  body: "Hi Ahad,\n\nWe'd love to discuss an opportunity with you...",
});

// ============================================================
// TYPES
// ============================================================

export interface CompanyFormData {
  name: string;
  email: string;
  company: string;
  role: string;
  employmentType: string;
  location: string;
  compensation: string;
  message: string;
}

interface CompanyFormProps {
  form: CompanyFormData;
  onChange: (field: keyof CompanyFormData, value: string) => void;
  onSubmit?: (event: React.FormEvent<HTMLFormElement>) => void;
  onSuccess?: () => void;
  onReset?: () => void;
}

type SubmitStatus = "idle" | "uploading" | "sending" | "sent" | "error";
type Currency = "BDT" | "USD";

const CURRENCY_OPTIONS: { value: Currency; label: string; symbol: string }[] = [
  { value: "BDT", label: "BDT", symbol: "৳" },
  { value: "USD", label: "USD", symbol: "$" },
];

// ============================================================
// HELPERS
// ============================================================

function formatCompensation(value: string, currency: Currency): string {
  const trimmed = value.trim();
  if (!trimmed) return "Not specified";

  if (/^(৳|\$|bdt|usd)/i.test(trimmed)) {
    return trimmed;
  }

  return currency === "BDT" ? `৳${trimmed} (BDT)` : `$${trimmed} (USD)`;
}

function escapeHtml(text: string): string {
  return text
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

async function uploadDocumentToCloudinary(file: File): Promise<string> {
  const formData = new FormData();
  formData.append("file", file);
  formData.append("upload_preset", CLOUDINARY_UPLOAD_PRESET);

  const response = await fetch(
    `https://api.cloudinary.com/v1_1/${CLOUDINARY_CLOUD_NAME}/auto/upload`,
    {
      method: "POST",
      body: formData,
    },
  );

  if (!response.ok) {
    const errBody = await response.json().catch(() => null);
    const reason =
      errBody?.error?.message ?? `Upload failed (${response.status})`;
    throw new Error(reason);
  }

  const data = (await response.json()) as { secure_url?: string };
  if (!data.secure_url || !data.secure_url.startsWith("https://")) {
    throw new Error("Could not retrieve downloadable file URL.");
  }

  return data.secure_url;
}

function buildAttachmentHtml(file: File, fileUrl: string): string {
  const safeName = escapeHtml(file.name);
  const safeUrl = escapeHtml(fileUrl);
  const sizeMb = (file.size / (1024 * 1024)).toFixed(2);

  return `
    <div style="margin-top: 20px; padding: 16px 18px; background-color: #ecfeff; border: 1px solid #a5f3fc; border-radius: 12px;">
      <p style="margin: 0 0 6px; font-size: 11px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.8px; color: #0e7490;">
        Job Description / Attached Document
      </p>
      <p style="margin: 0 0 12px; font-size: 14px; font-weight: 600; color: #0f172a; word-break: break-word;">
        ${safeName} <span style="font-weight: 400; color: #475569;">(${sizeMb} MB)</span>
      </p>
      <a
        href="${safeUrl}"
        target="_blank"
        rel="noopener noreferrer"
        style="display: inline-block; padding: 9px 16px; border-radius: 8px; background-color: #15919b; color: #ffffff; font-size: 13px; font-weight: 600; text-decoration: none;"
      >
        Open / Download Document
      </a>
    </div>
  `;
}

function getEmailErrorDetail(error: unknown): string {
  if (typeof error === "object" && error !== null) {
    const err = error as { text?: unknown; message?: unknown };
    if (typeof err.text === "string" && err.text) return err.text;
    if (typeof err.message === "string" && err.message) return err.message;
  }
  return "";
}

// ============================================================
// STYLES & CONSTANTS
// ============================================================

const inputClass = `
  h-12
  w-full
  rounded-xl
  border
  border-slate-700/80
  bg-slate-900/70
  px-4
  text-sm
  text-white
  outline-none
  transition
  placeholder:text-slate-500
  hover:border-slate-600
  focus:border-cyan-400
  focus:bg-slate-900
  focus:ring-2
  focus:ring-cyan-400/15
  disabled:cursor-not-allowed
  disabled:opacity-50
`;

const labelClass = `
  mb-2
  block
  text-sm
  font-medium
  text-slate-200
`;

const employmentTypes = [
  "Full-time",
  "Part-time",
  "Contract",
  "Remote",
  "Hybrid",
];

// ============================================================
// ANIMATION VARIANTS
// ============================================================

const EASE = [0.22, 1, 0.36, 1] as const;

const still: Variants = {
  hidden: { opacity: 1 },
  visible: { opacity: 1 },
};

const containerVariants: Variants = {
  hidden: { opacity: 0, x: 20 },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.45,
      ease: EASE,
      when: "beforeChildren",
      staggerChildren: 0.045,
    },
  },
  exit: {
    opacity: 0,
    x: -20,
    transition: { duration: 0.25, ease: "easeIn" },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 14, filter: "blur(4px)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.4, ease: EASE },
  },
};

const successVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1, delayChildren: 0.1 } },
};

function PrivacyNote({ reduceMotion }: { reduceMotion: boolean }) {
  return (
    <motion.div
      variants={reduceMotion ? still : itemVariants}
      className="
        text-center
        text-xs
        text-slate-500
        sm:col-span-2
      "
    >
      Your information will only be used to respond to you.
    </motion.div>
  );
}

const CompanyForm = ({
  form,
  onChange,
  onSubmit,
  onSuccess,
  onReset,
}: CompanyFormProps) => {
  const reduceMotion = Boolean(useReducedMotion());
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const [currency, setCurrency] = useState<Currency>("BDT");
  const [jdFile, setJdFile] = useState<File | null>(null);
  const [fileError, setFileError] = useState("");
  const [status, setStatus] = useState<SubmitStatus>("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const busy = status === "uploading" || status === "sending";
  const isSubmitDisabled = Boolean(fileError) || busy;

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const lowerName = file.name.toLowerCase();
    const isAllowedExt =
      lowerName.endsWith(".pdf") ||
      lowerName.endsWith(".doc") ||
      lowerName.endsWith(".docx");

    if (!isAllowedExt) {
      setFileError("Please upload a PDF, DOC, or DOCX file.");
      setJdFile(null);
      return;
    }

    if (file.size > MAX_FILE_SIZE_BYTES) {
      setFileError("File size must be 10 MB or smaller.");
      setJdFile(null);
      return;
    }

    setFileError("");
    setJdFile(file);
  };

  const handleRemoveFile = () => {
    setJdFile(null);
    setFileError("");
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const handleFormSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (fileError || busy) return;

    if (
      !form.name.trim() ||
      !form.email.trim() ||
      !form.company.trim() ||
      !form.role.trim() ||
      !form.message.trim()
    ) {
      setErrorMsg("Please complete all required fields.");
      setStatus("error");
      return;
    }

    if (!form.employmentType.trim()) {
      setErrorMsg("Please select an employment type.");
      setStatus("error");
      return;
    }

    setErrorMsg("");

    try {
      let attachmentHtml = "";
      let fileUrl = "";

      if (jdFile) {
        setStatus("uploading");
        fileUrl = await uploadDocumentToCloudinary(jdFile);
        attachmentHtml = buildAttachmentHtml(jdFile, fileUrl);
      }

      setStatus("sending");

      const formattedCompensation = formatCompensation(
        form.compensation,
        currency,
      );

      const composedMessage = [
        `Role / Position: ${form.role.trim()}`,
        `Employment Type: ${form.employmentType}`,
        `Location: ${form.location.trim() || "Not specified"}`,
        `Compensation: ${formattedCompensation}`,
        "",
        form.message.trim(),
      ].join("\n");

      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        {
          from_name: form.name.trim(),
          from_email: form.email.trim(),
          project_type: `Hiring • ${form.employmentType}`,
          company: form.company.trim(),
          budget: formattedCompensation,
          timeline: form.location.trim() || "Not specified",
          message: composedMessage,
          file_name: jdFile ? jdFile.name : "",
          file_url: fileUrl,
          attachment_html: attachmentHtml,
          other_text: "",
        },
        {
          publicKey: EMAILJS_PUBLIC_KEY,
        },
      );

      setStatus("sent");
      onSubmit?.(event);
      onSuccess?.();
    } catch (error: unknown) {
      console.error("Company form submit failed:", error);
      const detail = getEmailErrorDetail(error);
      setErrorMsg(
        `Something went wrong sending that${detail ? ` (${detail})` : ""}. Please try again, or email me directly.`,
      );
      setStatus("error");
    }
  };

  const handleSendAnother = () => {
    setErrorMsg("");
    setStatus("idle");
    handleRemoveFile();
    onReset?.();
  };

  return (
    <motion.div
      key="company"
      variants={reduceMotion ? still : containerVariants}
      initial="hidden"
      animate="visible"
      exit="exit"
      className="
        px-5
        py-7
        sm:px-8
        sm:py-8
      "
    >
      <AnimatePresence mode="wait" initial={false}>
        {status !== "sent" ? (
          <motion.div
            key="company-form-view"
            initial={reduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reduceMotion ? undefined : { opacity: 0, y: -12 }}
            transition={{ duration: 0.2 }}
          >
            {/* Header */}
            <motion.div
              variants={reduceMotion ? still : itemVariants}
              className="mb-7"
            >
              <motion.div
                whileHover={reduceMotion ? undefined : { scale: 1.03 }}
                transition={{ type: "spring", stiffness: 400, damping: 25 }}
                className="
                  mb-3
                  inline-flex
                  items-center
                  gap-2
                  rounded-full
                  border
                  border-cyan-400/20
                  bg-cyan-400/10
                  px-3
                  py-1.5
                  text-xs
                  font-medium
                  text-cyan-400
                "
              >
                <Building2 size={14} />
                Company & Hiring
              </motion.div>

              <h3 className="text-2xl font-bold tracking-tight text-white">
                Let's talk about the role
              </h3>

              <p className="mt-2 text-sm leading-6 text-slate-400">
                Tell me about the opportunity, team, and what you&apos;re
                looking to build together.
              </p>
            </motion.div>

            {/* Form */}
            <form
              onSubmit={handleFormSubmit}
              className="
                grid
                grid-cols-1
                gap-5
                sm:grid-cols-2
              "
            >
              {/* Full Name */}
              <motion.div variants={reduceMotion ? still : itemVariants}>
                <label className={labelClass}>
                  Full Name <span className="text-cyan-400">*</span>
                </label>

                <div className="relative">
                  <User
                    size={17}
                    className="
                      pointer-events-none
                      absolute
                      left-4
                      top-1/2
                      -translate-y-1/2
                      text-slate-500
                    "
                  />

                  <input
                    required
                    disabled={busy}
                    value={form.name}
                    onChange={(event) => onChange("name", event.target.value)}
                    placeholder="Your full name"
                    className={`${inputClass} pl-11`}
                  />
                </div>
              </motion.div>

              {/* Email */}
              <motion.div variants={reduceMotion ? still : itemVariants}>
                <label className={labelClass}>
                  Work Email <span className="text-cyan-400">*</span>
                </label>

                <div className="relative">
                  <Mail
                    size={17}
                    className="
                      pointer-events-none
                      absolute
                      left-4
                      top-1/2
                      -translate-y-1/2
                      text-slate-500
                    "
                  />

                  <input
                    required
                    type="email"
                    disabled={busy}
                    value={form.email}
                    onChange={(event) => onChange("email", event.target.value)}
                    placeholder="you@company.com"
                    className={`${inputClass} pl-11`}
                  />
                </div>
              </motion.div>

              {/* Company */}
              <motion.div variants={reduceMotion ? still : itemVariants}>
                <label className={labelClass}>
                  Company / Organization{" "}
                  <span className="text-cyan-400">*</span>
                </label>

                <div className="relative">
                  <Building2
                    size={17}
                    className="
                      pointer-events-none
                      absolute
                      left-4
                      top-1/2
                      -translate-y-1/2
                      text-slate-500
                    "
                  />

                  <input
                    required
                    disabled={busy}
                    value={form.company}
                    onChange={(event) =>
                      onChange("company", event.target.value)
                    }
                    placeholder="Company name"
                    className={`${inputClass} pl-11`}
                  />
                </div>
              </motion.div>

              {/* Role */}
              <motion.div variants={reduceMotion ? still : itemVariants}>
                <label className={labelClass}>
                  Role / Position <span className="text-cyan-400">*</span>
                </label>

                <div className="relative">
                  <BriefcaseBusiness
                    size={17}
                    className="
                      pointer-events-none
                      absolute
                      left-4
                      top-1/2
                      -translate-y-1/2
                      text-slate-500
                    "
                  />

                  <input
                    required
                    disabled={busy}
                    value={form.role}
                    onChange={(event) => onChange("role", event.target.value)}
                    placeholder="e.g. Frontend Developer"
                    className={`${inputClass} pl-11`}
                  />
                </div>
              </motion.div>

              {/* Employment Type */}
              <motion.div
                variants={reduceMotion ? still : itemVariants}
                className="sm:col-span-2"
              >
                <label className={labelClass}>
                  Employment Type <span className="text-cyan-400">*</span>
                </label>

                <div className="flex flex-wrap gap-2.5">
                  {employmentTypes.map((type) => {
                    const selected = form.employmentType === type;

                    return (
                      <motion.button
                        key={type}
                        type="button"
                        disabled={busy}
                        aria-pressed={selected}
                        whileHover={
                          !busy && !reduceMotion ? { y: -2 } : undefined
                        }
                        whileTap={
                          !busy && !reduceMotion ? { scale: 0.96 } : undefined
                        }
                        onClick={() => onChange("employmentType", type)}
                        className={`
                          relative
                          cursor-pointer
                          overflow-hidden
                          rounded-xl
                          border
                          px-4
                          py-2.5
                          text-sm
                          font-medium
                          transition-colors
                          disabled:cursor-not-allowed
                          disabled:opacity-50
                          ${
                            selected
                              ? "border-cyan-400/70 text-cyan-300"
                              : "border-slate-700/80 bg-slate-900/60 text-slate-400 hover:border-slate-600 hover:text-white"
                          }
                        `}
                      >
                        {selected && (
                          <motion.span
                            layoutId="company-employment-pill"
                            aria-hidden="true"
                            transition={{
                              type: "spring",
                              stiffness: 420,
                              damping: 30,
                            }}
                            className="
                              absolute
                              inset-0
                              rounded-xl
                              bg-cyan-400/15
                              shadow-[inset_0_0_12px_rgba(34,211,238,0.12)]
                            "
                          />
                        )}
                        <span className="relative z-10">{type}</span>
                      </motion.button>
                    );
                  })}
                </div>
              </motion.div>

              {/* Location */}
              <motion.div variants={reduceMotion ? still : itemVariants}>
                <label className={labelClass}>Location</label>

                <div className="relative">
                  <MapPin
                    size={17}
                    className="
                      pointer-events-none
                      absolute
                      left-4
                      top-1/2
                      -translate-y-1/2
                      text-slate-500
                    "
                  />

                  <input
                    disabled={busy}
                    value={form.location}
                    onChange={(event) =>
                      onChange("location", event.target.value)
                    }
                    placeholder="Dhaka / Remote"
                    className={`${inputClass} pl-11`}
                  />
                </div>
              </motion.div>

              {/* Compensation with BDT / USD Currency Switcher */}
              <motion.div variants={reduceMotion ? still : itemVariants}>
                <div className="mb-2 flex items-center justify-between gap-2">
                  <label
                    htmlFor="company-compensation"
                    className="text-sm font-medium text-slate-200"
                  >
                    Compensation{" "}
                    <span className="text-xs text-slate-500">(Optional)</span>
                  </label>

                  <div
                    role="group"
                    aria-label="Select compensation currency"
                    className="inline-flex items-center rounded-lg border border-slate-700/80 bg-slate-900/90 p-0.5"
                  >
                    {CURRENCY_OPTIONS.map((opt) => {
                      const active = currency === opt.value;

                      return (
                        <button
                          key={opt.value}
                          type="button"
                          disabled={busy}
                          aria-pressed={active}
                          onClick={() => setCurrency(opt.value)}
                          className={`
                            relative
                            cursor-pointer
                            rounded-md
                            px-2.5
                            py-1
                            text-[11px]
                            font-semibold
                            transition-colors
                            disabled:cursor-not-allowed
                            disabled:opacity-50
                            ${
                              active
                                ? "text-cyan-300"
                                : "text-slate-400 hover:text-slate-200"
                            }
                          `}
                        >
                          {active && (
                            <motion.span
                              layoutId="compensation-currency-pill"
                              aria-hidden="true"
                              transition={{
                                type: "spring",
                                stiffness: 450,
                                damping: 32,
                              }}
                              className="absolute inset-0 rounded-md bg-cyan-400/15 ring-1 ring-cyan-400/40"
                            />
                          )}
                          <span className="relative z-10">
                            {opt.symbol} {opt.label}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="relative">
                  <div className="pointer-events-none absolute left-4 top-1/2 flex -translate-y-1/2 items-center justify-center text-slate-400">
                    <AnimatePresence mode="wait" initial={false}>
                      {currency === "BDT" ? (
                        <motion.span
                          key="bdt-icon"
                          initial={reduceMotion ? false : { opacity: 0, y: 4 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={
                            reduceMotion ? undefined : { opacity: 0, y: -4 }
                          }
                          transition={{ duration: 0.15 }}
                          className="text-base font-bold leading-none text-cyan-400"
                        >
                          ৳
                        </motion.span>
                      ) : (
                        <motion.span
                          key="usd-icon"
                          initial={reduceMotion ? false : { opacity: 0, y: 4 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={
                            reduceMotion ? undefined : { opacity: 0, y: -4 }
                          }
                          transition={{ duration: 0.15 }}
                          className="flex text-cyan-400"
                        >
                          <DollarSign size={16} />
                        </motion.span>
                      )}
                    </AnimatePresence>
                  </div>

                  <input
                    id="company-compensation"
                    disabled={busy}
                    value={form.compensation}
                    onChange={(event) =>
                      onChange("compensation", event.target.value)
                    }
                    placeholder={
                      currency === "BDT"
                        ? "e.g. 40,000 – 70,000 / mo"
                        : "e.g. 20K – 40K / yr"
                    }
                    className={`${inputClass} pl-10`}
                  />
                </div>
              </motion.div>

              {/* Message */}
              <motion.div
                variants={reduceMotion ? still : itemVariants}
                className="sm:col-span-2"
              >
                <label className={labelClass}>
                  About the Opportunity <span className="text-cyan-400">*</span>
                </label>

                <textarea
                  required
                  disabled={busy}
                  rows={5}
                  maxLength={1000}
                  value={form.message}
                  onChange={(event) => onChange("message", event.target.value)}
                  placeholder="Tell me about the role, responsibilities, team, requirements, and anything else I should know..."
                  className="
                    w-full
                    resize-none
                    rounded-xl
                    border
                    border-slate-700/80
                    bg-slate-900/70
                    px-4
                    py-3
                    text-sm
                    leading-6
                    text-white
                    outline-none
                    transition
                    placeholder:text-slate-500
                    hover:border-slate-600
                    focus:border-cyan-400
                    focus:bg-slate-900
                    focus:ring-2
                    focus:ring-cyan-400/15
                    disabled:cursor-not-allowed
                    disabled:opacity-50
                  "
                />

                <div
                  className={`
                    mt-1
                    text-right
                    text-xs
                    transition-colors
                    ${
                      form.message.length >= 900
                        ? "text-amber-400"
                        : "text-slate-600"
                    }
                  `}
                >
                  {form.message.length}/1000
                </div>
              </motion.div>

              {/* Compact Optional Job Description Upload */}
              <motion.div
                variants={reduceMotion ? still : itemVariants}
                className="sm:col-span-2"
              >
                <label className={labelClass}>
                  Job Description / Brief{" "}
                  <span className="text-xs text-slate-500">(Optional)</span>
                </label>

                <input
                  ref={fileInputRef}
                  type="file"
                  disabled={busy}
                  accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                  onChange={handleFileChange}
                  className="hidden"
                />

                <AnimatePresence mode="wait" initial={false}>
                  {!jdFile ? (
                    <motion.button
                      key="jd-dropzone"
                      type="button"
                      disabled={busy}
                      onClick={() => fileInputRef.current?.click()}
                      initial={
                        reduceMotion ? false : { opacity: 0, scale: 0.98 }
                      }
                      animate={{ opacity: 1, scale: 1 }}
                      exit={
                        reduceMotion ? undefined : { opacity: 0, scale: 0.98 }
                      }
                      whileHover={
                        !busy && !reduceMotion ? { scale: 1.008 } : undefined
                      }
                      whileTap={
                        !busy && !reduceMotion ? { scale: 0.99 } : undefined
                      }
                      transition={{ duration: 0.2, ease: EASE }}
                      className="
                        group
                        flex
                        w-full
                        items-center
                        gap-3.5
                        rounded-2xl
                        border
                        border-dashed
                        border-slate-700
                        bg-slate-900/45
                        px-4
                        py-3.5
                        text-left
                        transition-colors
                        hover:border-cyan-400/60
                        hover:bg-cyan-400/[0.03]
                        disabled:cursor-not-allowed
                        disabled:opacity-50
                      "
                    >
                      <span
                        className="
                          flex
                          h-10
                          w-10
                          shrink-0
                          items-center
                          justify-center
                          rounded-xl
                          bg-cyan-400/10
                          text-cyan-400
                          transition-transform
                          group-hover:scale-105
                        "
                      >
                        <Paperclip size={18} />
                      </span>

                      <div className="min-w-0 flex-1">
                        <p className="text-sm font-medium text-slate-200">
                          Attach Job Description (JD)
                        </p>
                        <p className="text-xs text-slate-500">
                          PDF, DOC, DOCX • Optional, max 10 MB
                        </p>
                      </div>
                    </motion.button>
                  ) : (
                    <motion.div
                      key="jd-file-card"
                      initial={
                        reduceMotion ? false : { opacity: 0, y: 6, scale: 0.98 }
                      }
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={
                        reduceMotion
                          ? undefined
                          : { opacity: 0, y: -6, scale: 0.98 }
                      }
                      transition={{ duration: 0.22, ease: EASE }}
                      className="
                        flex
                        items-center
                        gap-3
                        rounded-2xl
                        border
                        border-cyan-400/20
                        bg-slate-900/70
                        p-3.5
                      "
                    >
                      <div
                        className="
                          flex
                          h-10
                          w-10
                          shrink-0
                          items-center
                          justify-center
                          rounded-xl
                          bg-cyan-400/10
                          text-cyan-400
                        "
                      >
                        <FileText size={18} />
                      </div>

                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-medium text-white">
                          {jdFile.name}
                        </p>
                        <p className="mt-0.5 text-xs text-slate-500">
                          {(jdFile.size / (1024 * 1024)).toFixed(2)} MB
                        </p>
                      </div>

                      <motion.button
                        type="button"
                        disabled={busy}
                        onClick={handleRemoveFile}
                        aria-label="Remove attached JD"
                        whileHover={reduceMotion ? undefined : { scale: 1.08 }}
                        whileTap={reduceMotion ? undefined : { scale: 0.92 }}
                        className="
                          flex
                          h-8
                          w-8
                          shrink-0
                          items-center
                          justify-center
                          rounded-lg
                          text-slate-500
                          transition-colors
                          hover:bg-red-400/10
                          hover:text-red-400
                          disabled:cursor-not-allowed
                          disabled:opacity-50
                        "
                      >
                        <Trash2 size={16} />
                      </motion.button>
                    </motion.div>
                  )}
                </AnimatePresence>

                <AnimatePresence>
                  {fileError && (
                    <motion.p
                      key="jd-file-error"
                      initial={
                        reduceMotion ? false : { opacity: 0, y: -4, height: 0 }
                      }
                      animate={{ opacity: 1, y: 0, height: "auto" }}
                      exit={
                        reduceMotion
                          ? undefined
                          : { opacity: 0, y: -4, height: 0 }
                      }
                      transition={{ duration: 0.2, ease: EASE }}
                      className="
                        mt-2
                        overflow-hidden
                        text-xs
                        font-medium
                        text-red-400
                      "
                    >
                      {fileError}
                    </motion.p>
                  )}
                </AnimatePresence>
              </motion.div>

              {/* Error Alert + Gmail Fallback */}
              <AnimatePresence initial={false}>
                {status === "error" && (
                  <motion.div
                    key={errorMsg}
                    role="alert"
                    initial={reduceMotion ? false : { opacity: 0, height: 0 }}
                    animate={{
                      opacity: 1,
                      height: "auto",
                      x: reduceMotion ? 0 : [0, -6, 6, -4, 4, 0],
                    }}
                    exit={reduceMotion ? undefined : { opacity: 0, height: 0 }}
                    transition={{
                      duration: 0.35,
                      x: { duration: 0.45, delay: 0.08 },
                    }}
                    className="
                      flex
                      items-start
                      gap-2.5
                      overflow-hidden
                      rounded-xl
                      border
                      border-red-400/20
                      bg-red-400/10
                      px-4
                      py-3
                      text-xs
                      leading-relaxed
                      text-red-300
                      sm:col-span-2
                    "
                  >
                    <AlertCircle size={16} className="mt-0.5 shrink-0" />
                    <div>
                      <span>{errorMsg} </span>
                      <a
                        href={GMAIL_COMPOSE_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-semibold text-cyan-300 underline underline-offset-2 hover:text-cyan-200"
                      >
                        {CONTACT_EMAIL}
                      </a>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Submit */}
              <motion.div
                variants={reduceMotion ? still : itemVariants}
                className="flex justify-center pt-1 sm:col-span-2"
              >
                <motion.button
                  type="submit"
                  disabled={isSubmitDisabled}
                  whileHover={
                    isSubmitDisabled || reduceMotion
                      ? undefined
                      : { scale: 1.02, y: -1 }
                  }
                  whileTap={
                    isSubmitDisabled || reduceMotion
                      ? undefined
                      : { scale: 0.97 }
                  }
                  transition={{ type: "spring", stiffness: 450, damping: 28 }}
                  className="group relative inline-flex items-center justify-center gap-3 overflow-hidden rounded-full bg-gradient-to-r from-[#1E5470] to-[#2a7fa3] px-5 py-3.5 text-sm font-semibold text-white shadow-lg shadow-[#2a7fa3]/20 transition-shadow duration-300 hover:shadow-xl hover:shadow-[#2a7fa3]/35 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2a7fa3] focus-visible:ring-offset-2 dark:focus-visible:ring-offset-slate-950 sm:w-auto sm:py-4 cursor-pointer"
                >
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 -translate-x-full skew-x-12 bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-full"
                  />

                  {busy ? (
                    <>
                      <Loader2 size={16} className="animate-spin" />
                      {status === "uploading"
                        ? "Uploading Document..."
                        : "Sending Opportunity..."}
                    </>
                  ) : (
                    <>
                      <Send
                        size={16}
                        className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      />
                      Send Opportunity
                    </>
                  )}
                </motion.button>
              </motion.div>

              <PrivacyNote reduceMotion={reduceMotion} />
            </form>
          </motion.div>
        ) : (
          /* Success State */
          <motion.div
            key="company-success-view"
            variants={reduceMotion ? still : successVariants}
            initial="hidden"
            animate="visible"
            role="status"
            className="py-8"
          >
            <motion.div
              variants={reduceMotion ? still : itemVariants}
              className="mb-5"
            >
              <svg
                width="56"
                height="56"
                viewBox="0 0 56 56"
                fill="none"
                aria-hidden="true"
              >
                <motion.circle
                  cx="28"
                  cy="28"
                  r="25"
                  stroke="#22d3ee"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  initial={reduceMotion ? false : { pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.7, ease: EASE }}
                />
                <motion.path
                  d="M17 29 L25 37 L40 20"
                  stroke="#22d3ee"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  initial={reduceMotion ? false : { pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.45, delay: 0.5, ease: EASE }}
                />
              </svg>
            </motion.div>

            <motion.h3
              variants={reduceMotion ? still : itemVariants}
              className="text-2xl font-bold text-white"
            >
              Opportunity received.
            </motion.h3>

            <motion.p
              variants={reduceMotion ? still : itemVariants}
              className="mt-2 max-w-md text-sm leading-6 text-slate-400"
            >
              Thanks, {form.name.split(" ")[0]}. I&apos;ll review the{" "}
              {form.role} role at {form.company} and get back to {form.email}{" "}
              soon.
            </motion.p>

            <motion.div
              variants={reduceMotion ? still : itemVariants}
              className="mt-6"
            >
              <motion.button
                type="button"
                onClick={handleSendAnother}
                whileHover={reduceMotion ? undefined : { scale: 1.02 }}
                whileTap={reduceMotion ? undefined : { scale: 0.97 }}
                className="
                  rounded-xl
                  border
                  border-cyan-400/30
                  bg-cyan-400/10
                  px-5
                  py-2.5
                  text-sm
                  font-medium
                  text-cyan-300
                  transition-colors
                  hover:border-cyan-400/60
                  hover:bg-cyan-400/15
                "
              >
                Send another inquiry
              </motion.button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default CompanyForm;
