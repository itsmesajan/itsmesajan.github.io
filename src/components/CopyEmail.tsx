"use client";

import { useRef, useState } from "react";

export function CopyEmail({ email }: { email: string }) {
  const [message, setMessage] = useState("");
  const timer = useRef<number>(undefined);

  const copy = async () => {
    let text = `Copied ${email}`;
    try {
      await navigator.clipboard.writeText(email);
    } catch {
      text = `Could not copy. Email: ${email}`;
    }
    setMessage(text);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setMessage(""), 5000);
  };

  return (
    <>
      <button type="button" onClick={copy} className="btn">Copy email</button>
      <div role="status" aria-live="polite" className="pointer-events-none fixed inset-x-4 bottom-4 z-50 flex justify-center">
        {message && <p className="border border-accent bg-surface px-4 py-2 text-sm break-all">{message}</p>}
      </div>
    </>
  );
}
