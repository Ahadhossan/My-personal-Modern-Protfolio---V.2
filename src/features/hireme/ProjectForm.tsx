"use client";

import React, { useState } from "react";
import emailjs from "@emailjs/browser";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  type Variants,
} from "framer-motion";
import {
  AlertCircle,
  DollarSign,
  FileText,
  Loader2,
  Paperclip,
  Rocket,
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
  subject: "Project Inquiry",
  body: "Hi Ahad,\n\nI'd like to discuss a project...",
});

// ============================================================
// TYPES
// ============================================================

export interface ProjectFormData {
  name: string;
  email: string;
  company: string;
  projectType: string;
  budget: string;
  timeline: string;
  message: string;
}

interface ProjectFormProps {
  form: ProjectFormData;
  onChange: (field: keyof ProjectFormData, value: string) => void;
  onSubmit?: (event: React.FormEvent<HTMLFormElement>) => void;
  onSuccess?: () => void;
  onReset?: () => void;
  projectFile: File | null;
  fileError: string;
  fileInputRef: React.RefObject<HTMLInputElement | null>;
  onFileChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
  onRemoveFile: () => void;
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

function formatBudget(value: string, currency: Currency): string {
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
  if (
    CLOUDINARY_CLOUD_NAME.startsWith("YOUR_") ||
    CLOUDINARY_UPLOAD_PRESET.startsWith("YOUR_")
  ) {
    throw new Error(
      "Cloudinary cloud name and unsigned preset must be configured to send downloadable PDF/DOCX files.",
    );
  }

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
        Attached Document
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
  focus:border-cyan-400
  focus:ring-2
  focus:ring-cyan-400/10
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

const projectTypes = [
  "Website",
  "Web App",
  "E-commerce",
  "Dashboard",
  "UI Development",
  "Other",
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
      staggerChildren: 0.05,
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

const ProjectForm = ({
  form,
  onChange,
  onSubmit,
  onSuccess,
  onReset,
  projectFile,
  fileError,
  fileInputRef,
  onFileChange,
  onRemoveFile,
}: ProjectFormProps) => {
  const reduceMotion = Boolean(useReducedMotion());
  const [currency, setCurrency] = useState<Currency>("BDT");
  const [status, setStatus] = useState<SubmitStatus>("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const busy = status === "uploading" || status === "sending";
  const isSubmitDisabled = Boolean(fileError) || busy;

  const handleFormSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (fileError || busy) return;

    if (
      !form.name.trim() ||
      !form.email.trim() ||
      !form.projectType.trim() ||
      !form.message.trim()
    ) {
      setErrorMsg("Please complete all required fields.");
      setStatus("error");
      return;
    }

    setErrorMsg("");

    try {
      let attachmentHtml = "";
      let fileUrl = "";

      if (projectFile) {
        setStatus("uploading");
        fileUrl = await uploadDocumentToCloudinary(projectFile);
        attachmentHtml = buildAttachmentHtml(projectFile, fileUrl);
      }

      setStatus("sending");

      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        {
          from_name: form.name.trim(),
          from_email: form.email.trim(),
          project_type: form.projectType || "Not specified",
          company: form.company.trim() || "Not specified",
          budget: formatBudget(form.budget, currency),
          timeline: form.timeline.trim() || "Not specified",
          message: form.message.trim(),
          file_name: projectFile ? projectFile.name : "",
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
      console.error("Project form submit failed:", error);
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
    onReset?.();
  };

  return (
    <motion.div
      key="project"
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
            key="project-form-view"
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
                <Rocket size={14} />
                Project Based
              </motion.div>

              <h3 className="text-2xl font-bold text-white">
                Let's build something great
              </h3>

              <p className="mt-2 text-sm leading-6 text-slate-400">
                Share your project details and let's turn your idea into
                something real.
              </p>
            </motion.div>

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
                  Email Address <span className="text-cyan-400">*</span>
                </label>

                <input
                  required
                  type="email"
                  disabled={busy}
                  value={form.email}
                  onChange={(event) => onChange("email", event.target.value)}
                  placeholder="you@example.com"
                  className={inputClass}
                />
              </motion.div>

              {/* Company */}
              <motion.div variants={reduceMotion ? still : itemVariants}>
                <label className={labelClass}>Company / Brand</label>

                <input
                  disabled={busy}
                  value={form.company}
                  onChange={(event) => onChange("company", event.target.value)}
                  placeholder="Optional"
                  className={inputClass}
                />
              </motion.div>

              {/* Project Type */}
              <motion.div variants={reduceMotion ? still : itemVariants}>
                <label className={labelClass}>
                  Project Type <span className="text-cyan-400">*</span>
                </label>

                <select
                  required
                  disabled={busy}
                  value={form.projectType}
                  onChange={(event) =>
                    onChange("projectType", event.target.value)
                  }
                  className={`${inputClass} cursor-pointer`}
                >
                  <option value="" className="bg-slate-900">
                    Select project type
                  </option>

                  {projectTypes.map((type) => (
                    <option key={type} value={type} className="bg-slate-900">
                      {type}
                    </option>
                  ))}
                </select>
              </motion.div>

              {/* Budget with BDT / USD Currency Switcher */}
              <motion.div variants={reduceMotion ? still : itemVariants}>
                <div className="mb-2 flex items-center justify-between gap-2">
                  <label
                    htmlFor="project-budget"
                    className="text-sm font-medium text-slate-200"
                  >
                    Estimated Budget
                  </label>

                  <div
                    role="group"
                    aria-label="Select budget currency"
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
                              layoutId="project-budget-currency-pill"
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
                          key="budget-bdt-icon"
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
                          key="budget-usd-icon"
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
                    id="project-budget"
                    disabled={busy}
                    value={form.budget}
                    onChange={(event) => onChange("budget", event.target.value)}
                    placeholder={
                      currency === "BDT"
                        ? "e.g. 25,000 – 50,000"
                        : "e.g. 500 – 1,000"
                    }
                    className={`${inputClass} pl-10`}
                  />
                </div>
              </motion.div>

              {/* Timeline */}
              <motion.div variants={reduceMotion ? still : itemVariants}>
                <label className={labelClass}>Expected Timeline</label>

                <input
                  disabled={busy}
                  value={form.timeline}
                  onChange={(event) => onChange("timeline", event.target.value)}
                  placeholder="e.g. 2–4 weeks"
                  className={inputClass}
                />
              </motion.div>

              {/* Message */}
              <motion.div
                variants={reduceMotion ? still : itemVariants}
                className="sm:col-span-2"
              >
                <label className={labelClass}>
                  Project Details <span className="text-cyan-400">*</span>
                </label>

                <textarea
                  required
                  disabled={busy}
                  rows={5}
                  maxLength={1500}
                  value={form.message}
                  onChange={(event) => onChange("message", event.target.value)}
                  placeholder="Tell me about your project, features, goals, current status, and specific requirements..."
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
                    focus:border-cyan-400
                    focus:ring-2
                    focus:ring-cyan-400/10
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
                      form.message.length >= 1400
                        ? "text-amber-400"
                        : "text-slate-600"
                    }
                  `}
                >
                  {form.message.length}/1500
                </div>
              </motion.div>

              {/* File Upload */}
              <motion.div
                variants={reduceMotion ? still : itemVariants}
                className="sm:col-span-2"
              >
                <label className={labelClass}>
                  Project Documents{" "}
                  <span className="text-xs text-slate-500">(Optional)</span>
                </label>

                <input
                  ref={fileInputRef}
                  type="file"
                  disabled={busy}
                  accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                  onChange={onFileChange}
                  className="hidden"
                />

                <AnimatePresence mode="wait" initial={false}>
                  {!projectFile ? (
                    <motion.button
                      key="upload-dropzone"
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
                        min-h-[135px]
                        w-full
                        flex-col
                        items-center
                        justify-center
                        rounded-2xl
                        border
                        border-dashed
                        border-slate-700
                        bg-slate-900/50
                        px-5
                        py-6
                        text-center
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
                          h-12
                          w-12
                          items-center
                          justify-center
                          rounded-xl
                          bg-cyan-400/10
                          text-cyan-400
                          transition
                          group-hover:scale-105
                        "
                      >
                        <Paperclip size={21} />
                      </span>

                      <span className="mt-3 text-sm font-semibold text-slate-200">
                        Attach project documents
                      </span>

                      <span className="mt-1 text-xs text-slate-500">
                        PDF, DOC, DOCX • Maximum 10 MB (Cloudinary free)
                      </span>
                    </motion.button>
                  ) : (
                    <motion.div
                      key="uploaded-file"
                      initial={
                        reduceMotion ? false : { opacity: 0, y: 8, scale: 0.98 }
                      }
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={
                        reduceMotion
                          ? undefined
                          : { opacity: 0, y: -8, scale: 0.98 }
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
                        p-4
                      "
                    >
                      <div
                        className="
                          flex
                          h-11
                          w-11
                          shrink-0
                          items-center
                          justify-center
                          rounded-xl
                          bg-cyan-400/10
                          text-cyan-400
                        "
                      >
                        <FileText size={20} />
                      </div>

                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-medium text-white">
                          {projectFile.name}
                        </p>

                        <p className="mt-0.5 text-xs text-slate-500">
                          {(projectFile.size / (1024 * 1024)).toFixed(2)} MB
                        </p>
                      </div>

                      <motion.button
                        type="button"
                        disabled={busy}
                        onClick={onRemoveFile}
                        aria-label="Remove attached file"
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
                      key="file-error"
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
                        : "Sending Request..."}
                    </>
                  ) : (
                    <>
                      <Send
                        size={16}
                        className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      />
                      Send Project Request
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
            key="project-success-view"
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
              Project request sent.
            </motion.h3>

            <motion.p
              variants={reduceMotion ? still : itemVariants}
              className="mt-2 max-w-md text-sm leading-6 text-slate-400"
            >
              Thanks, {form.name.split(" ")[0]}. I&apos;ll review your{" "}
              {form.projectType.toLowerCase()} details and reply to {form.email}{" "}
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
                Send another request
              </motion.button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default ProjectForm;
