export type ContactInput = { name: string; email: string; message: string };
export type ContactErrors = Partial<Record<keyof ContactInput, string>>;

/** Shared by the contact form and the playground's POST /api/contact. */
export function validateContact(input: unknown): ContactErrors {
  const data = (input && typeof input === "object" ? input : {}) as Record<string, unknown>;
  const text = (key: keyof ContactInput) => (typeof data[key] === "string" ? (data[key] as string).trim() : "");
  const errors: ContactErrors = {};
  const name = text("name");
  const email = text("email");
  const message = text("message");

  if (name.length < 2 || name.length > 80) errors.name = "Enter your name (2–80 characters).";
  if (email.length > 120 || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) errors.email = "Enter a valid email address.";
  if (message.length < 10 || message.length > 2000) errors.message = "Write a message of 10–2000 characters.";
  return errors;
}
