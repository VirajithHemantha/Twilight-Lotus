import { Fragment, type ReactNode } from "react";
import { invitation, type BlockId } from "@/data/invitation";
import { Countdown } from "./Countdown";
import { RsvpForm } from "./RsvpForm";
import { WishForm } from "./WishForm";

const { names, text, venue, family, schedule } = invitation;

const SECTION_ID: Record<BlockId, string> = {
  intro: "our-story", invitation: "invitation-details", family: "family", countdown: "date", schedule: "programme",
  dress: "dress-code", venue: "venue", rsvp: "rsvp", wishes: "wishes",
};
const POSITIONS = ["pos-center", "pos-left", "pos-right"];

const when = new Date(`${invitation.date}:00Z`); // read back in UTC, so the server's own time zone never matters
const format = (options: Intl.DateTimeFormatOptions) =>
  new Intl.DateTimeFormat("en-US", { ...options, timeZone: "UTC" }).format(when);

const Fine = () => <div className="fine" />;

function Person({ name, parents }: { name: string; parents: { father: string; mother: string } }) {
  return (
    <div className="person">
      <p className="names">{name}</p>
      <p className="parents">{parents.father}<br />{parents.mother}</p>
    </div>
  );
}

const CONTENT: Record<BlockId, () => ReactNode> = {
  intro: () => (
    <>
      <p className="kicker">{text.introTitle}</p>
      <p className="lead">{text.intro}</p>
    </>
  ),
  invitation: () => (
    <>
      <p className="kicker">{text.inviteTitle}</p>
      <p className="lead hosts">{text.hosts}</p>
      <div className="couple-block">
        <Person name={names.fullOne} parents={family.one} />
        <p className="and">{names.joiner}</p>
        <Person name={names.fullTwo} parents={family.two} />
      </div>
      <Fine />
      <p className="lead">{text.message}</p>
    </>
  ),
  family: () => (
    <>
      <p className="kicker">{text.familyTitle}</p>
      {([["one", names.fullOne], ["two", names.fullTwo]] as const).map(([side, name], i) => (
        <Fragment key={side}>
          {i > 0 && <Fine />}
          <div className="fam-side">
            <p className="note">{name}</p>
            <p className="lead">{family[side].father}</p>
            <p className="lead">{family[side].mother}</p>
          </div>
        </Fragment>
      ))}
    </>
  ),
  countdown: () => (
    <>
      <p className="kicker">{text.countdownTitle}</p>
      <p className="weekday">{format({ weekday: "long" })}</p>
      <p className="bigdate">{format({ day: "numeric", month: "long", year: "numeric" })}</p>
      <p className="lead">{format({ hour: "numeric", minute: "2-digit" })}</p>
      <Countdown date={invitation.date} />
    </>
  ),
  schedule: () => (
    <>
      <p className="bigdate">{text.scheduleTitle}</p>
      <ol className="prog" id="prog">
        {schedule.map((item) => {
          const note = [item.place, item.note].filter(Boolean).join(" · ");
          return (
            <li key={item.time + item.title}>
              <span className="t">{item.time}</span>
              <span>
                <span className="h">{item.title}</span>
                {note && <span className="n">{note}</span>}
              </span>
            </li>
          );
        })}
      </ol>
    </>
  ),
  dress: () => (
    <>
      <p className="kicker">{text.dressTitle}</p>
      <p className="bigdate dress">{text.dress}</p>
    </>
  ),
  venue: () => (
    <>
      <p className="kicker">{text.venueTitle}</p>
      <svg className="pin" viewBox="0 0 24 24" aria-hidden="true">
        <defs>
          <linearGradient id="pinGold" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#fff3cf" /><stop offset=".45" stopColor="#f1d08a" /><stop offset="1" stopColor="#c08a3a" />
          </linearGradient>
        </defs>
        <path d="M12 22s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12Zm0-9a3 3 0 1 1 0-6 3 3 0 0 1 0 6Z" fill="url(#pinGold)" />
      </svg>
      <p className="venue-name">{venue.name}</p>
      <p className="lead">{venue.address}</p>
      <div className="btns">
        <a className="btn" id="directionsButton" target="_blank" rel="noopener" href={venue.mapsUrl}>{text.directionsButton}</a>
      </div>
    </>
  ),
  rsvp: () => (
    <>
      <p className="bigdate">{text.rsvpTitle}</p>
      <p className="lead">{text.rsvpNote}</p>
      <RsvpForm />
    </>
  ),
  wishes: () => (
    <>
      <p className="bigdate">{text.wishesTitle}</p>
      <WishForm />
    </>
  ),
};

export function Blocks() {
  const middle = Math.floor(invitation.blocks.length / 2);
  return invitation.blocks.map((id, i) => (
    <Fragment key={id}>
      {/* open water between the two halves of the journey */}
      {i === middle && <div id="passage" aria-hidden="true" />}
      <section className={`stop blk-${id}`} id={SECTION_ID[id]} data-block={id}>
        <div className={`glass ${POSITIONS[i % 3]}`}>
          <i className="wow-apex" aria-hidden="true" />
          <div className="gin">{CONTENT[id]()}</div>
        </div>
      </section>
    </Fragment>
  ));
}

const CHAPTERS: [BlockId, string][] = [
  ["invitation", text.inviteTitle], ["countdown", text.countdownTitle], ["venue", text.venueTitle],
  ["schedule", text.scheduleTitle], ["dress", text.dressTitle], ["rsvp", text.rsvpTitle],
];

export function ChapterDots() {
  return (
    <ol className="dots" id="dots">
      {CHAPTERS.filter(([id]) => invitation.blocks.includes(id)).map(([id, label]) => (
        <li key={id}><a href={`#${SECTION_ID[id]}`} title={label} aria-label={label} /></li>
      ))}
    </ol>
  );
}
