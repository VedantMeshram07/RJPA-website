// Client-safe field definitions shared by the admin forms and the server-side saver.
export type Option = { value: string; label: string };

export type Field =
  | { kind: "text"; name: string; label: string; required?: boolean; help?: string; placeholder?: string; max?: number; readonly?: boolean; inputMode?: "text" | "tel" | "url" | "email" }
  | { kind: "slug"; name: string; label: string; from: string; help?: string }
  | { kind: "textarea"; name: string; label: string; required?: boolean; help?: string; rows?: number; max?: number }
  | { kind: "number"; name: string; label: string; required?: boolean; help?: string; min?: number; max?: number }
  | { kind: "bool"; name: string; label: string; help?: string }
  | { kind: "select"; name: string; label: string; required?: boolean; help?: string; options?: Option[]; optionsFrom?: string }
  | { kind: "date"; name: string; label: string; required?: boolean; help?: string }
  | { kind: "datetime"; name: string; label: string; required?: boolean; help?: string }
  | { kind: "image"; name: string; label: string; help?: string; required?: boolean }
  | { kind: "file"; name: string; label: string; help?: string; required?: boolean }
  | { kind: "images"; name: string; label: string; help?: string }
  | { kind: "list"; name: string; label: string; help?: string; itemLabel: string; placeholder?: string }
  | { kind: "pair"; name: string; label: string; mr: string; en: string; control?: "text" | "textarea"; required?: boolean; help?: string; rows?: number; max?: number }
  | { kind: "repeater"; name: string; label: string; help?: string; itemLabel: string; item: Field[]; addLabel?: string };

export type Section = { title?: string; note?: string; fields: Field[] };

export type FormErrors = Record<string, string>;
export type FormState = { ok: boolean; message?: string; errors?: FormErrors; at?: number };

export const NO_STATE: FormState = { ok: false };
