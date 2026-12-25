"use client";
import { useId, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { CheckCircle2, LoaderCircle } from "lucide-react";
import { Link } from "@/lib/i18n/navigation";
import { enquirySchema, EXTRA_KEYS, GIVE_OPTIONS, type EnquiryInput } from "@/lib/enquiry-schema";
import { buttonClass } from "@/components/ui/Button";

type Role = "volunteer" | "mentor" | "donor" | "new_centre";
const ROLES: Role[] = ["volunteer", "mentor", "donor", "new_centre"];
const input =
  "min-h-11 w-full rounded-lg border border-line bg-white px-3 py-2 text-base text-ink focus:border-primary aria-[invalid=true]:border-danger";

type Errors = Record<string, string>;

function Field({ label, error, optional, children, id }: {
  label: string; error?: string; optional?: string; children: React.ReactNode; id: string;
}) {
  const t = useTranslations("form.errors");
  return (
    <div>
      <label htmlFor={id} className="mb-1 block font-semibold">
        {label} {optional && <span className="font-normal text-muted">{optional}</span>}
      </label>
      {children}
      {error && <p id={`${id}-err`} role="alert" className="mt-1 text-sm font-medium text-danger">{t(error)}</p>}
    </div>
  );
}

export function EnquiryForm({ mode, defaultRole }: { mode: "contact" | "join"; defaultRole?: Role }) {
  const t = useTranslations("form");
  const j = useTranslations("join");
  const uid = useId();
  const formRef = useRef<HTMLFormElement>(null);
  const [role, setRole] = useState<Role>(defaultRole ?? "volunteer");
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error" | "rate">("idle");
  const type = mode === "contact" ? "contact" : role;
  const id = (n: string) => `${uid}-${n}`;
  const attrs = (n: string) => ({
    id: id(n), name: n,
    "aria-invalid": errors[n] ? true : undefined,
    "aria-describedby": errors[n] ? `${id(n)}-err` : undefined,
  });

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const s = (k: string) => String(fd.get(k) ?? "").trim();
    const extra: Record<string, string | string[]> = {};
    for (const k of EXTRA_KEYS[type]) {
      const all = fd.getAll(k).map(String).filter(Boolean);
      if (k === "give") extra[k] = all;
      else if (all[0]) extra[k] = all[0].trim();
    }
    const payload = {
      type, name: s("name"), phone: s("phone"), email: s("email"), city: s("city"), message: s("message"),
      consent: fd.get("consent") === "on", website: s("website"), extra,
    };
    const parsed = enquirySchema.safeParse(payload);
    if (!parsed.success) {
      const errs: Errors = {};
      for (const i of parsed.error.issues) errs[String(i.path[0])] ??= i.message;
      setErrors(errs);
      requestAnimationFrame(() => formRef.current?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus());
      return;
    }
    setErrors({});
    setStatus("sending");
    try {
      const res = await fetch("/api/enquiry", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload as EnquiryInput) });
      if (res.ok) { setStatus("done"); return; }
      if (res.status === 429) { setStatus("rate"); return; }
      if (res.status === 422) {
        const data = await res.json();
        setErrors(data.errors ?? {});
        setStatus("idle");
        return;
      }
      setStatus("error");
    } catch {
      setStatus("error");
    }
  }

  if (status === "done") {
    return (
      <div role="status" className="rounded-xl border border-success/30 bg-success/10 p-6 text-center">
        <CheckCircle2 aria-hidden className="mx-auto h-12 w-12 text-success" />
        <p className="mt-2 text-xl font-bold">{t("successTitle")}</p>
        <p className="mt-1 text-muted">{t("successBody")}</p>
        <button type="button" className={buttonClass("outline", "md", "mt-5")} onClick={() => { setStatus("idle"); formRef.current?.reset(); }}>
          {t("sendAnother")}
        </button>
      </div>
    );
  }

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate className="grid gap-4">
      {mode === "join" && (
        <fieldset>
          <legend className="mb-2 font-semibold">{j("roleLabel")}</legend>
          <div className="grid gap-2 sm:grid-cols-2">
            {ROLES.map((r) => (
              <label key={r} className={`flex min-h-14 cursor-pointer items-start gap-3 rounded-xl border-2 p-3 has-[:focus-visible]:outline has-[:focus-visible]:outline-[3px] has-[:focus-visible]:outline-accent ${role === r ? "border-primary bg-primary/5" : "border-line bg-white"}`}>
                <input type="radio" name="role" value={r} checked={role === r} onChange={() => setRole(r)} className="mt-1.5 h-4 w-4 accent-[var(--t-primary)]" />
                <span>
                  <span className="block font-semibold">{j(`role.${r}`)}</span>
                  <span className="block text-sm text-muted">{j(`roleDesc.${r}`)}</span>
                </span>
              </label>
            ))}
          </div>
        </fieldset>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        <Field id={id("name")} label={t("name")} error={errors.name}>
          <input {...attrs("name")} type="text" autoComplete="name" required className={input} />
        </Field>
        <Field id={id("city")} label={t("city")} optional={t("optional")}>
          <input {...attrs("city")} type="text" autoComplete="address-level2" className={input} />
        </Field>
        <Field id={id("phone")} label={t("phone")} error={errors.phone}>
          <input {...attrs("phone")} type="tel" inputMode="tel" autoComplete="tel" className={input} />
        </Field>
        <Field id={id("email")} label={t("email")} error={errors.email}>
          <input {...attrs("email")} type="email" autoComplete="email" className={input} />
        </Field>
      </div>

      {mode === "join" && role === "volunteer" && (
        <div className="grid gap-4 sm:grid-cols-2">
          <Field id={id("skills")} label={j("skills")} optional={t("optional")}><input {...attrs("skills")} type="text" className={input} /></Field>
          <Field id={id("availability")} label={j("availability")} optional={t("optional")}><input {...attrs("availability")} type="text" className={input} /></Field>
        </div>
      )}
      {mode === "join" && role === "mentor" && (
        <div className="grid gap-4 sm:grid-cols-2">
          <Field id={id("profession")} label={j("profession")} optional={t("optional")}><input {...attrs("profession")} type="text" className={input} /></Field>
          <Field id={id("exam_areas")} label={j("examAreas")} optional={t("optional")}><input {...attrs("exam_areas")} type="text" className={input} /></Field>
        </div>
      )}
      {mode === "join" && role === "donor" && (
        <fieldset>
          <legend className="mb-2 font-semibold">{j("giveWhat")}</legend>
          <div className="flex flex-wrap gap-2">
            {GIVE_OPTIONS.map((g) => (
              <label key={g} className="flex min-h-11 cursor-pointer items-center gap-2 rounded-full border border-line bg-white px-4 has-[:checked]:border-primary has-[:checked]:bg-primary/5">
                <input type="checkbox" name="give" value={g} className="h-4 w-4 accent-[var(--t-primary)]" />
                {j(`give.${g}`)}
              </label>
            ))}
          </div>
        </fieldset>
      )}
      {mode === "join" && role === "new_centre" && (
        <div className="grid gap-4 sm:grid-cols-2">
          <Field id={id("centre_name")} label={j("centreName")} optional={t("optional")}><input {...attrs("centre_name")} type="text" className={input} /></Field>
          <Field id={id("centre_location")} label={j("centreLocation")} optional={t("optional")}><input {...attrs("centre_location")} type="text" className={input} /></Field>
          <Field id={id("centre_space")} label={j("centreSpace")} optional={t("optional")}><input {...attrs("centre_space")} type="text" className={input} /></Field>
          <Field id={id("centre_coordinator")} label={j("centreCoordinator")} optional={t("optional")}><input {...attrs("centre_coordinator")} type="text" className={input} /></Field>
        </div>
      )}

      <Field id={id("message")} label={t("message")} optional={mode === "join" ? t("optional") : undefined} error={errors.message}>
        <textarea {...attrs("message")} rows={4} className={input} />
      </Field>

      {/* Honeypot: hidden from people, visible to naive bots. */}
      <div aria-hidden className="absolute -start-[9999px] h-0 w-0 overflow-hidden">
        <label>Website<input type="text" name="website" tabIndex={-1} autoComplete="off" /></label>
      </div>

      <div>
        <label className="flex cursor-pointer items-start gap-3">
          <input {...attrs("consent")} type="checkbox" className="mt-1.5 h-5 w-5 accent-[var(--t-primary)]" />
          <span>
            {t("consentLead")}{" "}
            <Link href="/privacy" target="_blank" className="font-semibold text-primary underline underline-offset-2">{t("consentLink")}</Link>
            {t("consentTail")}
          </span>
        </label>
        {errors.consent && <p id={`${id("consent")}-err`} role="alert" className="mt-1 text-sm font-medium text-danger">{t(`errors.${errors.consent}`)}</p>}
      </div>

      {(status === "error" || status === "rate") && (
        <p role="alert" className="rounded-lg bg-danger/10 p-3 font-medium text-danger">
          {status === "rate" ? t("errorRate") : t("errorGeneric")}
        </p>
      )}

      <div>
        <button type="submit" disabled={status === "sending"} className={buttonClass("primary", "md", "w-full sm:w-auto")}>
          {status === "sending" && <LoaderCircle aria-hidden className="h-5 w-5 animate-spin" />}
          {status === "sending" ? t("sending") : t("submit")}
        </button>
      </div>
    </form>
  );
}
