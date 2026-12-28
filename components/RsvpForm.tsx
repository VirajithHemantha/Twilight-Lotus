"use client";

import { useState, type FormEvent } from "react";
import { invitation } from "@/data/invitation";
import { flagEmpty, sendReply } from "@/lib/sendReply";

const { text, rsvp } = invitation;

export function RsvpForm() {
  const [guests, setGuests] = useState(1);
  const [attending, setAttending] = useState<"yes" | "no">("yes");
  const [status, setStatus] = useState("");

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const field = e.currentTarget.elements.namedItem("name") as HTMLInputElement;
    const name = field.value.trim();
    if (!name) return flagEmpty(field);
    const sent = await sendReply({ type: "rsvp", name, attending, guests: attending === "yes" ? guests : 0 });
    setStatus(sent ? "Thank you! Your reply has been sent." : text.notSent);
  }

  return (
    <form id="rsvpForm" className={`rform${attending === "no" ? " declined" : ""}`} noValidate onSubmit={submit}>
      <div>
        <label className="q" htmlFor="rName">{text.nameLabel}</label>
        <input id="rName" name="name" type="text" required autoComplete="name" maxLength={80} />
      </div>
      <div className="gcount">
        <label className="q" htmlFor="rGuests">{text.guestsLabel}</label>
        <div className="stepper">
          <button type="button" className="gstep" aria-label="−" disabled={guests <= 1} onClick={() => setGuests(guests - 1)}>−</button>
          <input id="rGuests" name="guests" type="number" inputMode="numeric" min={1} max={rsvp.maxGuests} value={guests} readOnly />
          <button type="button" className="gstep" aria-label="+" disabled={guests >= rsvp.maxGuests} onClick={() => setGuests(guests + 1)}>+</button>
        </div>
      </div>
      <div className="pills" role="radiogroup">
        {([["yes", `✓ ${text.rsvpYes}`], ["no", `✕ ${text.rsvpNo}`]] as const).map(([value, label]) => (
          <label className="pill" key={value}>
            <input type="radio" name="attending" value={value} checked={attending === value} onChange={() => setAttending(value)} />
            <span>{label}</span>
          </label>
        ))}
      </div>
      <button className="btn" type="submit">{text.rsvpButton}</button>
      <p className="rstat" id="rsvpStatus" role="status" aria-live="polite">{status}</p>
    </form>
  );
}
