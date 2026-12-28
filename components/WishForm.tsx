"use client";

import { useState, type FormEvent } from "react";
import { invitation } from "@/data/invitation";
import { flagEmpty, sendReply } from "@/lib/sendReply";

const { text } = invitation;

export function WishForm() {
  const [status, setStatus] = useState("");

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fields = e.currentTarget.elements;
    const name = (fields.namedItem("name") as HTMLInputElement).value.trim();
    const box = fields.namedItem("message") as HTMLTextAreaElement;
    const message = box.value.trim();
    if (!message) return flagEmpty(box);
    const sent = await sendReply({ type: "wish", name, message });
    setStatus(sent ? "Thank you! Your wishes have been sent." : text.notSent);
  }

  return (
    <form id="wishForm" className="rform" noValidate onSubmit={submit}>
      <div>
        <label className="q" htmlFor="wName">{text.nameLabel}</label>
        <input id="wName" name="name" type="text" autoComplete="name" maxLength={80} />
      </div>
      <div>
        <label className="q" htmlFor="wMsg">{text.wishLabel}</label>
        <textarea id="wMsg" name="message" maxLength={400} required placeholder={text.wishPlaceholder} />
      </div>
      <button className="btn" type="submit">{text.wishesButton}</button>
      <p className="rstat" id="wishStatus" role="status" aria-live="polite">{status}</p>
    </form>
  );
}
