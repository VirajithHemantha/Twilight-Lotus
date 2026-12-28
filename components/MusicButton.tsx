import { invitation } from "@/data/invitation";

export function MusicButton() {
  if (!invitation.music) return null;
  return (
    <button className="music invitemint-n" id="music" type="button" aria-label="Play music" data-src={invitation.music}>
      <span className="bars" aria-hidden="true"><i /><i /><i /><i /></span>
      <img className="invitemint-note" alt="" aria-hidden="true" src="/orn/music-note.webp" />
      <span className="snd" aria-hidden="true">
        <span className="disc" />
        <svg className="note" viewBox="0 0 24 24"><path d="M9 18.5a3 3 0 1 1-2-2.83V5.2l12-2.7v12.5a3 3 0 1 1-2-2.83V7.1l-8 1.8v9.6Z" /></svg>
        <svg className="wave" viewBox="0 0 78 78">
          <path d="M62 24a24 24 0 0 1 0 30" /><path d="M68 18a32 32 0 0 1 0 42" /><path d="M16 24a24 24 0 0 0 0 30" />
        </svg>
        <i className="slash" />
      </span>
    </button>
  );
}
