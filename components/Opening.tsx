import { invitation } from "@/data/invitation";

export function Opening() {
  const { names, text } = invitation;
  return (
    <div className="opening" id="opening" tabIndex={0}>
      <div className="op-in">
        <div className="op-mono wow-shine wow-wipe" id="opMono">
          {names.one} <span className="amp">{names.joiner}</span> {names.two}
        </div>
        <div className="op-hint"><i /><span id="opHint">{text.openHint}</span></div>
      </div>
    </div>
  );
}
