"use client";

import type { FormEvent } from "react";
import { useState } from "react";
import { hasConfiguredValue } from "@/lib/portfolio-links";

type ContactFormProps = {
  email: string;
  note: string;
};

const inputClass =
  "w-full rounded-[0.95rem] border border-white/10 bg-white/[0.03] px-4 py-2.5 text-sm text-white outline-none transition-colors placeholder:text-white/28 focus:border-white/18";

export function ContactForm({ email, note }: ContactFormProps) {
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const hasEmail = hasConfiguredValue(email);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!hasEmail) {
      return;
    }

    const mailtoHref = `mailto:${email}?subject=${encodeURIComponent(
      subject.trim(),
    )}&body=${encodeURIComponent(message.trim())}`;

    window.location.href = mailtoHref;
  };

  return (
    <form className="mt-5 space-y-3.5" onSubmit={handleSubmit}>
      <div>
        <label
          htmlFor="subject"
          className="mb-1.5 block text-[13px] font-medium text-white/62"
        >
          Subject
        </label>
        <input
          id="subject"
          name="subject"
          type="text"
          required
          className={inputClass}
          placeholder="What would you like to talk about?"
          value={subject}
          onChange={(event) => setSubject(event.target.value)}
        />
      </div>

      <div>
        <label
          htmlFor="message"
          className="mb-1.5 block text-[13px] font-medium text-white/62"
        >
          Message
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={6}
          className={`${inputClass} resize-none`}
          placeholder="Tell me about your project, question, or idea."
          value={message}
          onChange={(event) => setMessage(event.target.value)}
        />
      </div>

      <button
        type="submit"
        disabled={!hasEmail}
        className="inline-flex w-full items-center justify-center rounded-md border border-white/10 bg-[#232b31] px-4 py-2.5 text-[13px] font-medium text-white transition-colors hover:bg-[#1d2429] disabled:cursor-not-allowed disabled:opacity-45"
      >
        Send Message
      </button>

      <p className="text-center text-[11px] leading-5 text-white/40">{note}</p>
    </form>
  );
}
