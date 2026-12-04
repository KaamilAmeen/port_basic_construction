"use client";

import { useRef, useState } from "react";
import {
  ArrowUpRight,
  CaretDown,
  CheckCircle,
  WarningCircle,
} from "@phosphor-icons/react";

import { cn } from "@/lib/cn";
import {
  budgetRanges,
  formspreeEndpoint,
  isFormspreeConfigured,
  projectTypes,
  site,
} from "@/lib/site";

type FieldName =
  | "name"
  | "email"
  | "phone"
  | "projectType"
  | "location"
  | "description";

type FieldErrors = Partial<Record<FieldName, string>>;
type Status = "idle" | "submitting" | "success" | "error" | "unconfigured";

const messages = {
  success:
    "Thank you. Your consultation request has been received. We will be in touch shortly.",
  error: `Your request could not be sent. Please try again, or email ${site.email}.`,
  unconfigured: `This demonstration form is not connected yet. Email ${site.email} or message the studio on WhatsApp to start a conversation.`,
};

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function EnquiryForm() {
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<Status>("idle");
  const formRef = useRef<HTMLFormElement>(null);

  const clearFieldError = (field: FieldName) => {
    setErrors((current) => {
      if (!current[field]) {
        return current;
      }

      const next = { ...current };
      delete next[field];
      return next;
    });
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const form = event.currentTarget;
    const formData = new FormData(form);

    const values = {
      name: String(formData.get("name") ?? "").trim(),
      email: String(formData.get("email") ?? "").trim(),
      phone: String(formData.get("phone") ?? "").trim(),
      projectType: String(formData.get("projectType") ?? "").trim(),
      location: String(formData.get("location") ?? "").trim(),
      budget: String(formData.get("budget") ?? "").trim(),
      description: String(formData.get("description") ?? "").trim(),
    };

    const nextErrors: FieldErrors = {};

    if (values.name.length < 2) {
      nextErrors.name = "Please enter your full name.";
    }

    if (!emailPattern.test(values.email)) {
      nextErrors.email = "Please enter a valid email address.";
    }

    if (values.phone && values.phone.replace(/\D/g, "").length < 7) {
      nextErrors.phone = "Please enter a valid phone number.";
    }

    if (!values.projectType) {
      nextErrors.projectType = "Please choose a project type.";
    }

    if (values.location.length < 2) {
      nextErrors.location = "Please enter the project location.";
    }

    if (values.description.length < 10) {
      nextErrors.description =
        "Please add a little more detail about the project.";
    }

    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      const firstField = Object.keys(nextErrors)[0];
      form.querySelector<HTMLElement>(`[name="${firstField}"]`)?.focus();
      return;
    }

    if (!isFormspreeConfigured) {
      setStatus("unconfigured");
      return;
    }

    setStatus("submitting");

    try {
      const response = await fetch(formspreeEndpoint, {
        method: "POST",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...values,
          _subject: "New project consultation request",
        }),
      });

      if (!response.ok) {
        setStatus("error");
        return;
      }

      form.reset();
      setErrors({});
      setStatus("success");
    } catch {
      setStatus("error");
    }
  };

  if (status === "success") {
    return (
      <div
        role="status"
        className="flex flex-col items-center justify-center py-16 text-center"
      >
        <span className="flex size-16 items-center justify-center rounded-full bg-success/10 text-success">
          <CheckCircle aria-hidden="true" size={32} weight="light" />
        </span>
        <h3 className="mt-6 type-heading-5">Request received</h3>
        <p className="mt-3 max-w-sm type-body-6 text-charcoal/65">
          {messages.success}
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="mt-8 type-title-4 text-charcoal underline decoration-charcoal/20 underline-offset-4 transition-colors duration-300 hover:decoration-charcoal"
        >
          Send another request
        </button>
      </div>
    );
  }

  return (
    <form
      ref={formRef}
      onSubmit={handleSubmit}
      noValidate
      className="text-charcoal"
    >
      <div>
        <h3 className="type-heading-5">Project enquiry</h3>
        <p className="mt-2 type-caption-2 text-charcoal/55">
          Share a few details and the studio will follow up with the next step.
        </p>
      </div>

      <div className="mt-8 grid gap-6 md:grid-cols-2">
        <div>
          <label
            htmlFor="name"
            className="type-caption-1 text-charcoal/75"
          >
            Full name <span className="text-charcoal/40">(required)</span>
          </label>
          <input
            id="name"
            name="name"
            type="text"
            autoComplete="name"
            required
            aria-invalid={errors.name ? true : undefined}
            aria-describedby={errors.name ? "name-error" : undefined}
            onInput={() => clearFieldError("name")}
            className={cn(
              "field-base mt-2 type-body-3 aria-invalid:border-error",
            )}
          />
          {errors.name ? (
            <p id="name-error" className="mt-2 type-caption-2 text-error">
              {errors.name}
            </p>
          ) : null}
        </div>

        <div>
          <label
            htmlFor="email"
            className="type-caption-1 text-charcoal/75"
          >
            Email address <span className="text-charcoal/40">(required)</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            required
            aria-invalid={errors.email ? true : undefined}
            aria-describedby={errors.email ? "email-error" : undefined}
            onInput={() => clearFieldError("email")}
            className="field-base mt-2 type-body-3 aria-invalid:border-error"
          />
          {errors.email ? (
            <p id="email-error" className="mt-2 type-caption-2 text-error">
              {errors.email}
            </p>
          ) : null}
        </div>

        <div>
          <label
            htmlFor="phone"
            className="type-caption-1 text-charcoal/75"
          >
            Phone number <span className="text-charcoal/40">(optional)</span>
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            aria-invalid={errors.phone ? true : undefined}
            aria-describedby={errors.phone ? "phone-error" : undefined}
            onInput={() => clearFieldError("phone")}
            className="field-base mt-2 type-body-3 aria-invalid:border-error"
          />
          {errors.phone ? (
            <p id="phone-error" className="mt-2 type-caption-2 text-error">
              {errors.phone}
            </p>
          ) : null}
        </div>

        <div>
          <label
            htmlFor="projectType"
            className="type-caption-1 text-charcoal/75"
          >
            Project type <span className="text-charcoal/40">(required)</span>
          </label>
          <div className="relative mt-2">
            <select
              id="projectType"
              name="projectType"
              required
              defaultValue=""
              aria-invalid={errors.projectType ? true : undefined}
              aria-describedby={
                errors.projectType ? "projectType-error" : undefined
              }
              onChange={() => clearFieldError("projectType")}
              className="field-base appearance-none pr-10 type-body-3 aria-invalid:border-error"
            >
              <option value="" disabled>
                Select a project type
              </option>
              {projectTypes.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>
            <CaretDown
              aria-hidden="true"
              size={16}
              weight="regular"
              className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-charcoal/45"
            />
          </div>
          {errors.projectType ? (
            <p id="projectType-error" className="mt-2 type-caption-2 text-error">
              {errors.projectType}
            </p>
          ) : null}
        </div>

        <div>
          <label
            htmlFor="location"
            className="type-caption-1 text-charcoal/75"
          >
            Project location{" "}
            <span className="text-charcoal/40">(required)</span>
          </label>
          <input
            id="location"
            name="location"
            type="text"
            autoComplete="address-level2"
            required
            aria-invalid={errors.location ? true : undefined}
            aria-describedby={errors.location ? "location-error" : undefined}
            onInput={() => clearFieldError("location")}
            className="field-base mt-2 type-body-3 aria-invalid:border-error"
          />
          {errors.location ? (
            <p id="location-error" className="mt-2 type-caption-2 text-error">
              {errors.location}
            </p>
          ) : null}
        </div>

        <div>
          <label
            htmlFor="budget"
            className="type-caption-1 text-charcoal/75"
          >
            Estimated budget{" "}
            <span className="text-charcoal/40">(optional)</span>
          </label>
          <div className="relative mt-2">
            <select
              id="budget"
              name="budget"
              defaultValue="Prefer not to say"
              className="field-base appearance-none pr-10 type-body-3"
            >
              {budgetRanges.map((range) => (
                <option key={range} value={range}>
                  {range}
                </option>
              ))}
            </select>
            <CaretDown
              aria-hidden="true"
              size={16}
              weight="regular"
              className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-charcoal/45"
            />
          </div>
        </div>

        <div className="md:col-span-2">
          <label
            htmlFor="description"
            className="type-caption-1 text-charcoal/75"
          >
            Project description{" "}
            <span className="text-charcoal/40">(required)</span>
          </label>
          <textarea
            id="description"
            name="description"
            rows={5}
            required
            aria-invalid={errors.description ? true : undefined}
            aria-describedby={
              errors.description ? "description-error" : undefined
            }
            onInput={() => clearFieldError("description")}
            className="field-base mt-2 resize-y type-body-3 aria-invalid:border-error"
            placeholder="Tell us about the space, the scope and the stage the project is at."
          />
          {errors.description ? (
            <p id="description-error" className="mt-2 type-caption-2 text-error">
              {errors.description}
            </p>
          ) : null}
        </div>
      </div>

      <input
        type="text"
        name="_gotcha"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="hidden"
      />

      <p className="mt-6 type-caption-5 text-charcoal/50">
        By sending this request, you agree to the{" "}
        <a
          href="/privacy"
          className="underline decoration-charcoal/20 underline-offset-4 transition-colors duration-300 hover:decoration-charcoal"
        >
          privacy notice
        </a>
        .
      </p>

      <button
        type="submit"
        disabled={status === "submitting"}
        aria-busy={status === "submitting"}
        className="group mt-4 inline-flex min-h-12 w-full items-center justify-center gap-3 rounded-full bg-charcoal px-3 py-2 type-button-md text-ivory transition-[background-color,transform] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-charcoal/90 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-70"
      >
        <span>
          {status === "submitting"
            ? "Sending request"
            : "Send consultation request"}
        </span>
        <ArrowUpRight
          aria-hidden="true"
          size={18}
          weight="regular"
          className="transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
        />
      </button>

      {status === "error" || status === "unconfigured" ? (
        <div
          role="alert"
          className="mt-6 flex items-start gap-3 rounded-lg border border-error/30 bg-error/5 p-4"
        >
          <WarningCircle
            aria-hidden="true"
            size={18}
            weight="regular"
            className="mt-0.5 shrink-0 text-error"
          />
          <p className="type-caption-2 text-error">
            {status === "error" ? messages.error : messages.unconfigured}
          </p>
        </div>
      ) : null}
    </form>
  );
}
