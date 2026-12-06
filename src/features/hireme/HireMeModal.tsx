import React, { useEffect, useRef, useState } from "react";

import {
  AnimatePresence,
  motion,
  useReducedMotion,
  type Variants,
} from "framer-motion";

import { ArrowLeft, X } from "lucide-react";

import HireTypeSelection, { type HireType } from "./HireTypeSelection";

import CompanyForm, { type CompanyFormData } from "./CompanyForm";

import ProjectForm, { type ProjectFormData } from "./ProjectForm";
import HireSuccess from "./HireSuccess";

/* =========================================================
   TYPES
========================================================= */

type Step = "select" | "company" | "project" | "success";

type SubmittedType = "company" | "project" | null;

/* =========================================================
   CONSTANTS
========================================================= */

const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10 MB (Cloudinary free limit)

const ALLOWED_FILE_EXTENSIONS = [".pdf", ".doc", ".docx"];

const ALLOWED_FILE_TYPES = [
  "application/pdf",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
];

const EASE = [0.22, 1, 0.36, 1] as const;

// How far along the flow each step is (drives the progress bar)
const STEP_PROGRESS: Record<Step, number> = {
  select: 1 / 3,
  company: 2 / 3,
  project: 2 / 3,
  success: 1,
};

const STEP_TITLE: Record<Step, string> = {
  select: "How can I help?",
  company: "Company Opportunity",
  project: "Start a Project",
  success: "Request Submitted",
};

/* =========================================================
   ANIMATION VARIANTS
========================================================= */

// Steps slide in the direction you are travelling:
// forward -> new step comes from the right, back -> from the left.
const stepVariants: Variants = {
  enter: (direction: number) => ({ opacity: 0, x: direction * 36 }),
  center: { opacity: 1, x: 0, transition: { duration: 0.3, ease: EASE } },
  exit: (direction: number) => ({
    opacity: 0,
    x: direction * -36,
    transition: { duration: 0.18, ease: "easeIn" },
  }),
};

// Reduced motion: a plain, very short cross-fade
const stepVariantsReduced: Variants = {
  enter: { opacity: 0 },
  center: { opacity: 1, transition: { duration: 0.1 } },
  exit: { opacity: 0, transition: { duration: 0.1 } },
};

/* =========================================================
   PROPS
========================================================= */

interface HireMeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

/* =========================================================
   INITIAL COMPANY FORM
========================================================= */

const initialCompanyForm: CompanyFormData = {
  name: "",
  email: "",
  company: "",
  role: "",
  employmentType: "",
  location: "",
  compensation: "",
  message: "",
};

/* =========================================================
   INITIAL PROJECT FORM
========================================================= */

const initialProjectForm: ProjectFormData = {
  name: "",
  email: "",
  company: "",
  projectType: "",
  budget: "",
  timeline: "",
  message: "",
};

/* =========================================================
   COMPONENT
========================================================= */

const HireMeModal = ({ isOpen, onClose }: HireMeModalProps) => {
  const reduceMotion = Boolean(useReducedMotion());

  /* =======================================================
     STATE
  ======================================================= */

  const [step, setStep] = useState<Step>("select");

  // 1 = moving forward through the flow, -1 = going back
  const [direction, setDirection] = useState(1);

  const [submittedType, setSubmittedType] = useState<SubmittedType>(null);

  const [companyForm, setCompanyForm] = useState<CompanyFormData>({
    ...initialCompanyForm,
  });

  const [projectForm, setProjectForm] = useState<ProjectFormData>({
    ...initialProjectForm,
  });

  const [projectFile, setProjectFile] = useState<File | null>(null);

  const [fileError, setFileError] = useState("");

  const fileInputRef = useRef<HTMLInputElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  /* =======================================================
     SELECT TYPE
  ======================================================= */

  const handleSelectType = (type: HireType) => {
    setDirection(1);

    if (type === "company") {
      setStep("company");
    }

    if (type === "project") {
      setStep("project");
    }
  };

  /* =======================================================
     COMPANY CHANGE
  ======================================================= */

  const handleCompanyChange = (field: keyof CompanyFormData, value: string) => {
    setCompanyForm((previous) => ({
      ...previous,
      [field]: value,
    }));
  };

  /* =======================================================
     PROJECT CHANGE
  ======================================================= */

  const handleProjectChange = (field: keyof ProjectFormData, value: string) => {
    setProjectForm((previous) => ({
      ...previous,
      [field]: value,
    }));
  };

  /* =======================================================
     BACK
  ======================================================= */

  const handleBack = () => {
    setDirection(-1);

    if (step === "company" || step === "project") {
      setStep("select");
      return;
    }

    if (step === "success") {
      setStep("select");
      setSubmittedType(null);
    }
  };

  const handleBackToSubmittedForm = () => {
    const targetStep: Step =
      submittedType === "company" ? "company" : "project";

    setDirection(-1);

    if (targetStep === "company") {
      setCompanyForm({ ...initialCompanyForm });
    } else {
      setProjectForm({ ...initialProjectForm });
      handleRemoveFile();
    }

    setSubmittedType(null);
    setStep(targetStep);
  };

  /* =======================================================
     FILE CHANGE
  ======================================================= */

  const handleProjectFileChange = (
    event: React.ChangeEvent<HTMLInputElement>,
  ) => {
    setFileError("");

    const file = event.target.files?.[0];

    if (!file) {
      setProjectFile(null);
      return;
    }

    const fileName = file.name.toLowerCase();

    const hasValidExtension = ALLOWED_FILE_EXTENSIONS.some((extension) =>
      fileName.endsWith(extension),
    );

    const hasValidMime = ALLOWED_FILE_TYPES.includes(file.type);

    /* -------------------------------------------------------
       FILE TYPE
    ------------------------------------------------------- */

    if (!hasValidExtension && !hasValidMime) {
      setProjectFile(null);

      setFileError(
        "Invalid file type. Please upload only PDF, DOC, or DOCX files.",
      );

      event.target.value = "";

      return;
    }

    /* -------------------------------------------------------
       FILE SIZE
    ------------------------------------------------------- */

    if (file.size > MAX_FILE_SIZE) {
      setProjectFile(null);

      setFileError("File size is too large. Maximum allowed size is 10 MB.");

      event.target.value = "";

      return;
    }

    /* -------------------------------------------------------
       VALID FILE
    ------------------------------------------------------- */

    setProjectFile(file);
  };

  /* =======================================================
     REMOVE FILE
  ======================================================= */

  const handleRemoveFile = () => {
    setProjectFile(null);
    setFileError("");

    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  /* =======================================================
     COMPANY SUBMIT
  ======================================================= */

  const handleCompanySubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    setDirection(1);
    setSubmittedType("company");
    setStep("success");
  };

  /* =======================================================
     PROJECT SUBMIT
  ======================================================= */

  const handleProjectSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (fileError) {
      return;
    }

    if (projectFile && projectFile.size > MAX_FILE_SIZE) {
      setFileError("File size is too large. Maximum allowed size is 10 MB.");

      return;
    }

    setDirection(1);
    setSubmittedType("project");
    setStep("success");
  };

  /* =======================================================
     RESET
  ======================================================= */

  const resetForm = () => {
    setStep("select");

    setDirection(1);

    setSubmittedType(null);

    setCompanyForm({
      ...initialCompanyForm,
    });

    setProjectForm({
      ...initialProjectForm,
    });

    setProjectFile(null);

    setFileError("");

    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  /* =======================================================
     CLOSE
     The form is reset AFTER the closing animation has finished
     (see onExitComplete below). If it were reset right away, the
     modal would flash back to the first step while it fades out.
  ======================================================= */

  const handleClose = () => {
    onClose();
  };

  /* =======================================================
     ESC KEY
  ======================================================= */

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        handleClose();
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  /* =======================================================
     BODY SCROLL
  ======================================================= */

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen]);

  /* =======================================================
     SCROLL TO TOP WHEN THE STEP CHANGES
  ======================================================= */

  useEffect(() => {
    contentRef.current?.scrollTo({ top: 0 });
  }, [step]);

  /* =======================================================
     RENDER
     The `isOpen` check lives INSIDE AnimatePresence. Returning null
     before it (as the old code did) removes the modal instantly, so the
     exit animation could never play.
  ======================================================= */

  const variants = reduceMotion ? stepVariantsReduced : stepVariants;

  return (
    <AnimatePresence onExitComplete={resetForm}>
      {isOpen && (
        <div
          key="hire-me-modal"
          className="
            fixed
            inset-0
            z-[1000]
            flex
            items-center
            justify-center
            p-3
            sm:p-5
          "
        >
          {/* =================================================
              BACKDROP
              (no backdrop-blur: blurring the whole page while
              it keeps animating behind is expensive)
          ================================================= */}

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={handleClose}
            className="
              absolute
              inset-0
              bg-slate-950/90
            "
          />

          {/* =================================================
              MODAL
          ================================================= */}

          <motion.div
            initial={
              reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.94, y: 32 }
            }
            animate={
              reduceMotion
                ? { opacity: 1 }
                : {
                    opacity: 1,
                    scale: 1,
                    y: 0,
                    transition: { type: "spring", stiffness: 260, damping: 26 },
                  }
            }
            exit={
              reduceMotion
                ? { opacity: 0 }
                : {
                    opacity: 0,
                    scale: 0.96,
                    y: 20,
                    transition: { duration: 0.2, ease: "easeIn" },
                  }
            }
            role="dialog"
            aria-modal="true"
            aria-label="Hire Me"
            onClick={(event) => event.stopPropagation()}
            className="
              relative
              flex
              w-full
              max-w-5xl
              max-h-[94vh]
              flex-col
              overflow-hidden
              rounded-3xl
              border
              border-cyan-400/20
              bg-[#07111f]
              shadow-[0_25px_100px_rgba(0,0,0,0.65)]
            "
          >
            {/* Glow */}
            <div
              className="
                pointer-events-none
                absolute
                -left-32
                -top-32
                h-80
                w-80
                rounded-full
                bg-cyan-500/10
                blur-3xl
              "
            />

            {/* =================================================
                HEADER
            ================================================= */}

            <div
              className="
                relative
                flex
                shrink-0
                items-center
                justify-between
                border-b
                border-slate-800/80
                px-4
                py-4
                sm:px-7
              "
            >
              {/* Header Left */}
              <div
                className="
                  flex
                  min-w-0
                  items-center
                  gap-3
                "
              >
                {/* Back: pops in and out */}
                <AnimatePresence initial={false}>
                  {(step === "company" || step === "project") && (
                    <motion.button
                      key="back"
                      type="button"
                      onClick={handleBack}
                      aria-label="Go back"
                      initial={
                        reduceMotion
                          ? false
                          : { opacity: 0, scale: 0.5, x: -10 }
                      }
                      animate={{ opacity: 1, scale: 1, x: 0 }}
                      exit={
                        reduceMotion
                          ? undefined
                          : { opacity: 0, scale: 0.5, x: -10 }
                      }
                      whileHover={reduceMotion ? undefined : { x: -2 }}
                      whileTap={reduceMotion ? undefined : { scale: 0.9 }}
                      transition={{
                        type: "spring",
                        stiffness: 400,
                        damping: 22,
                      }}
                      className="
                        flex
                        h-9
                        w-9
                        shrink-0
                        cursor-pointer
                        items-center
                        justify-center
                        rounded-lg
                        border
                        border-slate-700
                        text-slate-300
                        transition-colors
                        hover:border-cyan-400
                        hover:bg-cyan-400/10
                        hover:text-cyan-400
                      "
                    >
                      <ArrowLeft size={17} />
                    </motion.button>
                  )}
                </AnimatePresence>

                {/* Title: slides to make room for the back button,
                    and the heading text swaps with a short slide */}
                <motion.div layout="position" className="min-w-0">
                  <p
                    className="
                      text-[10px]
                      font-medium
                      uppercase
                      tracking-[0.22em]
                      text-cyan-400
                      sm:text-xs
                    "
                  >
                    Let&apos;s Work Together
                  </p>

                  <div className="mt-1 h-7 overflow-hidden">
                    <AnimatePresence mode="wait" initial={false}>
                      <motion.h2
                        key={step}
                        initial={reduceMotion ? false : { opacity: 0, y: 14 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={reduceMotion ? undefined : { opacity: 0, y: -14 }}
                        transition={{ duration: 0.18, ease: "easeOut" }}
                        className="
                          truncate
                          text-base
                          font-semibold
                          leading-7
                          text-white
                          sm:text-lg
                        "
                      >
                        {STEP_TITLE[step]}
                      </motion.h2>
                    </AnimatePresence>
                  </div>
                </motion.div>
              </div>

              {/* Close */}
              <motion.button
                type="button"
                onClick={handleClose}
                aria-label="Close Hire Me"
                whileHover={reduceMotion ? undefined : { rotate: 90 }}
                whileTap={reduceMotion ? undefined : { scale: 0.88 }}
                transition={{ type: "spring", stiffness: 400, damping: 20 }}
                className="
                  flex
                  h-9
                  w-9
                  shrink-0
                  cursor-pointer
                  items-center
                  justify-center
                  rounded-lg
                  border
                  border-slate-700
                  text-slate-400
                  transition-colors
                  hover:border-red-400/50
                  hover:bg-red-400/10
                  hover:text-red-400
                "
              >
                <X size={18} />
              </motion.button>

              {/* Progress line along the bottom of the header */}
              <div
                aria-hidden="true"
                className="absolute inset-x-0 -bottom-px h-[2px] bg-slate-800/60"
              >
                <motion.div
                  initial={false}
                  animate={{ width: `${STEP_PROGRESS[step] * 100}%` }}
                  transition={
                    reduceMotion
                      ? { duration: 0 }
                      : { type: "spring", stiffness: 120, damping: 20 }
                  }
                  className="h-full bg-gradient-to-r from-cyan-500 to-cyan-300 shadow-[0_0_10px_rgba(34,211,238,0.6)]"
                />
              </div>
            </div>

            {/* =================================================
                CONTENT
            ================================================= */}

            <div
              ref={contentRef}
              className="
                relative
                min-h-0
                flex-1
                overflow-y-auto
                overscroll-contain
              "
            >
              <AnimatePresence mode="wait" initial={false} custom={direction}>
                {/* =================================================
                    SELECT
                ================================================= */}

                {step === "select" && (
                  <motion.div
                    key="select"
                    custom={direction}
                    variants={variants}
                    initial="enter"
                    animate="center"
                    exit="exit"
                  >
                    <HireTypeSelection onSelect={handleSelectType} />
                  </motion.div>
                )}

                {/* =================================================
                    COMPANY
                ================================================= */}

                {step === "company" && (
                  <motion.div
                    key="company"
                    custom={direction}
                    variants={variants}
                    initial="enter"
                    animate="center"
                    exit="exit"
                  >
                    <CompanyForm
                      form={companyForm}
                      onChange={handleCompanyChange}
                      onSubmit={handleCompanySubmit}
                    />
                  </motion.div>
                )}

                {/* =================================================
                    PROJECT
                ================================================= */}

                {step === "project" && (
                  <motion.div
                    key="project"
                    custom={direction}
                    variants={variants}
                    initial="enter"
                    animate="center"
                    exit="exit"
                  >
                    <ProjectForm
                      form={projectForm}
                      onChange={handleProjectChange}
                      onSubmit={handleProjectSubmit}
                      projectFile={projectFile}
                      fileError={fileError}
                      fileInputRef={fileInputRef}
                      onFileChange={handleProjectFileChange}
                      onRemoveFile={handleRemoveFile}
                    />
                  </motion.div>
                )}

                {/* =================================================
                    SUCCESS
                ================================================= */}

                {step === "success" && (
                  <motion.div
                    key="success"
                    custom={direction}
                    variants={variants}
                    initial="enter"
                    animate="center"
                    exit="exit"
                  >
                    <HireSuccess
                      submittedType={submittedType}
                      onClose={handleClose}
                      onBackToForm={handleBackToSubmittedForm}
                    />
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default HireMeModal;
