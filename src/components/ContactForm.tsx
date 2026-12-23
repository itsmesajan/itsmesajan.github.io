"use client";

import { useState } from "react";
import { validateContact, type ContactErrors, type ContactInput } from "@/lib/validate";

const KEY = process.env.NEXT_PUBLIC_WEB3FORMS_KEY;
const FIELDS: { name: keyof ContactInput; label: string; type: string; autoComplete: string }[] = [
  { name: "name", label: "Your name", type: "text", autoComplete: "name" },
  { name: "email", label: "Your email", type: "email", autoComplete: "email" },
  { name: "message", label: "Message", type: "textarea", autoComplete: "off" },
];

export function ContactForm({ to }: { to: string }) {
  const [errors, setErrors] = useState<ContactErrors>({});
  const [note, setNote] = useState("");
  const [sending, setSending] = useState(false);

  // Only fields already showing an error are re-checked, so nobody is scolded mid-typing.
  const recheck = (name: keyof ContactInput, value: string) => {
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: validateContact({ [name]: value })[name] }));
  };

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    if (data.get("botcheck")) return; // honeypot

    const input = Object.fromEntries(FIELDS.map((f) => [f.name, String(data.get(f.name) ?? "").trim()])) as ContactInput;
    const found = validateContact(input);
    setErrors(found);
    setNote("");
    const firstBad = FIELDS.find((f) => found[f.name]);
    if (firstBad) {
      (form.elements.namedItem(firstBad.name) as HTMLElement).focus();
      return;
    }

    if (!KEY) {
      const query = `subject=${encodeURIComponent(`Portfolio message from ${input.name}`)}&body=${encodeURIComponent(`${input.message}\n\n${input.name} <${input.email}>`)}`;
      window.location.href = `mailto:${to}?${query}`;
      setNote(`Opening your email app. If nothing happens, write to ${to}.`);
      return;
    }

    setSending(true);
    try {
      data.append("access_key", KEY);
      data.append("subject", `Portfolio message from ${input.name}`);
      const res = await fetch("https://api.web3forms.com/submit", { method: "POST", headers: { Accept: "application/json" }, body: data });
      if (!(await res.json()).success) throw new Error("rejected");
      form.reset();
      setNote("Message sent. Thank you, I will reply soon.");
    } catch {
      setNote(`The message did not send. Please try again or write to ${to}.`);
    } finally {
      setSending(false);
    }
  };

  return (
    <form onSubmit={submit} noValidate className="space-y-4">
      <input type="checkbox" name="botcheck" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
      {FIELDS.map(({ name, label, type, autoComplete }) => {
        const props = {
          id: `contact-${name}`,
          name,
          autoComplete,
          required: true,
          onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => recheck(name, e.target.value),
          className: "field mt-1.5",
          "aria-invalid": Boolean(errors[name]),
          "aria-describedby": errors[name] ? `contact-${name}-error` : undefined,
        };
        return (
          <div key={name}>
            <label htmlFor={props.id} className="label">{label}</label>
            {type === "textarea" ? <textarea {...props} rows={5} /> : <input {...props} type={type} />}
            {errors[name] && <p id={`contact-${name}-error`} className="mt-1 text-sm text-bad">{errors[name]}</p>}
          </div>
        );
      })}
      <button type="submit" disabled={sending} className="btn btn-primary w-full">{sending ? "Sending…" : "Send message"}</button>
      <p role="status" className="text-sm text-muted">{note}</p>
    </form>
  );
}
